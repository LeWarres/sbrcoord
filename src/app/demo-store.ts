import { Injectable, computed, signal } from '@angular/core';
import { findBand } from './bands';
import { SHOWS, Show } from './home/shows';
import { SONGS, Song } from './lounge/songs';
import { PRODUCTS, Product } from './merch/products';

export interface Proposal {
  bands: { name: string; price: number; offer: number }[];
  date: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface Merch {
  name: string;
  price: number;
  shipping: number;
  photo: Blob;
}

export interface Single {
  title: string;
  band: string;
  audio: Blob;
  cover: Blob;
}

export interface ShowDate {
  band: string;
  venue: string;
  country: string;
  /** yyyy-mm-dd */
  date: string;
  photo?: Blob;
}

export type Stored<T> = T & { id: number };

const STORES = ['proposals', 'merch', 'singles', 'shows'];
let connection: Promise<IDBDatabase> | undefined;

function database(): Promise<IDBDatabase> {
  return (connection ??= new Promise((resolve, reject) => {
    const request = indexedDB.open('sabrok-demo', 1);
    request.onupgradeneeded = () =>
      STORES.forEach((name) => request.result.createObjectStore(name, { keyPath: 'id', autoIncrement: true }));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }));
}

/** One IndexedDB store mirrored in a signal. IndexedDB because it can hold images and audio. */
class Collection<T extends object> {
  private readonly state = signal<Stored<T>[]>([]);
  readonly items = this.state.asReadonly();
  private readonly ready: Promise<void>;

  constructor(private readonly name: string) {
    this.ready = this.run<Stored<T>[]>('readonly', (store) => store.getAll()).then(
      (items) => this.state.set(items),
      () => undefined, // Storage blocked: start empty; add() reports the failure.
    );
  }

  async add(item: T): Promise<void> {
    await this.ready;
    const id = await this.run<number>('readwrite', (store) => store.add(item) as IDBRequest<number>);
    this.state.update((items) => [...items, { ...item, id }]);
  }

  async update(item: Stored<T>): Promise<void> {
    await this.run('readwrite', (store) => store.put(item));
    this.state.update((items) => items.map((old) => (old.id === item.id ? item : old)));
  }

  async remove(id: number): Promise<void> {
    await this.run('readwrite', (store) => store.delete(id));
    this.state.update((items) => items.filter((item) => item.id !== id));
  }

  private async run<R>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest): Promise<R> {
    const db = await database();
    return new Promise<R>((resolve, reject) => {
      const transaction = db.transaction(this.name, mode);
      const request = action(transaction.objectStore(this.name));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = transaction.onabort = () => reject(transaction.error);
    });
  }
}

// ponytail: demo storage, visible only in this browser. Replace with an API plus login before going live.
@Injectable({ providedIn: 'root' })
export class DemoStore {
  readonly proposals = new Collection<Proposal>('proposals');
  readonly merch = new Collection<Merch>('merch');
  readonly singles = new Collection<Single>('singles');
  readonly shows = new Collection<ShowDate>('shows');

  // What visitors see: uploads together with the dummy data.

  /** Shows from today on, soonest first. */
  readonly upcoming = computed<Show[]>(() => {
    const today = new Date().toLocaleDateString('sv-SE');
    const all: ShowDate[] = [...this.shows.items(), ...SHOWS];
    return all
      .filter((show) => show.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(({ band, venue, country, date, photo }) => ({
        band,
        venue,
        country: country ?? '', // Shows saved before this field existed.
        isoDate: date,
        date: longDate(date),
        image: photo ? fileUrl(photo) : (findBand(band)?.image ?? ''),
      }));
  });

  readonly songs = computed<Song[]>(() => [
    ...this.singles.items().map(({ title, band, cover, audio }) => ({ title, band, cover: fileUrl(cover), src: fileUrl(audio) })),
    ...SONGS,
  ]);

  readonly products = computed<Product[]>(() => [
    ...this.merch.items().map(({ name, price, shipping, photo }) => ({ name, price, shipping, photo: fileUrl(photo) })),
    ...PRODUCTS,
  ]);
}

const urls = new WeakMap<Blob, string>();

/** Stable object URL for a stored file. */
export function fileUrl(file: Blob): string {
  let url = urls.get(file);
  if (!url) urls.set(file, (url = URL.createObjectURL(file)));
  return url;
}

/** Turns yyyy-mm-dd into a Spanish date, in local time. */
export function longDate(date: string): string {
  return new Date(`${date}T00:00`).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });
}
