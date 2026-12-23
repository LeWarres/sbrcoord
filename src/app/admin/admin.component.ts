import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { BANDS } from '../bands';
import { DemoStore, Proposal, Stored, fileUrl, longDate } from '../demo-store';
import { SHOWS } from '../home/shows';

type FormName = 'merch' | 'singles' | 'shows';

/** An error whose message is meant for the person filling in the form. */
class FormError extends Error {}

@Component({
  selector: 'app-admin',
  imports: [DecimalPipe],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminComponent {
  protected readonly store = inject(DemoStore);
  protected readonly bands = BANDS;
  protected readonly countries = [...new Set(SHOWS.map((show) => show.country))];
  protected readonly fileUrl = fileUrl;
  protected readonly longDate = longDate;
  protected readonly today = new Date().toLocaleDateString('sv-SE');
  protected readonly notice = signal<{ form: FormName; text: string } | null>(null);
  /** Newest first. */
  protected readonly proposals = computed(() => [...this.store.proposals.items()].reverse());

  protected offerTotal(proposal: Proposal): number {
    return proposal.bands.reduce((sum, band) => sum + band.offer, 0);
  }

  protected priceTotal(proposal: Proposal): number {
    return proposal.bands.reduce((sum, band) => sum + band.price, 0);
  }

  protected decide(proposal: Stored<Proposal>, status: Proposal['status']): void {
    this.store.proposals.update({ ...proposal, status });
  }

  protected addMerch(event: Event): Promise<void> {
    return this.save(event, 'merch', (data) =>
      this.store.merch.add({
        name: text(data, 'name'),
        price: Number(data.get('price')),
        shipping: Number(data.get('shipping')),
        photo: image(data, 'photo'),
      }),
    );
  }

  protected addSingle(event: Event): Promise<void> {
    return this.save(event, 'singles', (data) => {
      const audio = data.get('audio') as File;
      if (!audio.size || !(audio.type === 'audio/mpeg' || /\.mp3$/i.test(audio.name))) {
        throw new FormError('El audio debe ser un archivo MP3.');
      }
      return this.store.singles.add({ title: text(data, 'title'), band: text(data, 'band'), audio, cover: image(data, 'cover') });
    });
  }

  protected addShow(event: Event): Promise<void> {
    return this.save(event, 'shows', (data) => {
      const show = { band: text(data, 'band'), venue: text(data, 'venue'), country: text(data, 'country'), date: text(data, 'date') };
      const hasPhoto = (data.get('photo') as File).size > 0;
      return this.store.shows.add(hasPhoto ? { ...show, photo: image(data, 'photo') } : show);
    });
  }

  protected remove(collection: { remove(id: number): Promise<void> }, id: number, name: string): void {
    if (confirm(`¿Eliminar "${name}"? No se puede deshacer.`)) collection.remove(id);
  }

  private async save(event: Event, form: FormName, add: (data: FormData) => Promise<void>): Promise<void> {
    event.preventDefault();
    const element = event.target as HTMLFormElement;
    try {
      await add(new FormData(element));
      element.reset();
      this.notice.set({ form, text: 'Guardado.' });
    } catch (error) {
      const message = error instanceof FormError ? error.message : 'No se pudo guardar. Revisa el espacio libre del navegador.';
      this.notice.set({ form, text: message });
    }
  }
}

function text(data: FormData, name: string): string {
  const value = String(data.get(name) ?? '').trim();
  if (!value) throw new FormError('Completa todos los campos.');
  return value;
}

function image(data: FormData, name: string): File {
  const file = data.get(name) as File;
  if (!file.size || !file.type.startsWith('image/')) throw new FormError('La foto debe ser una imagen.');
  return file;
}
