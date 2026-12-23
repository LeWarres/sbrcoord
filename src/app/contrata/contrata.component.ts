import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { BANDS, Band } from '../bands';
import { DemoStore } from '../demo-store';

interface Slot {
  band: Band;
  /** NaN while the field is empty. */
  offer: number;
}

const POSTER_ROWS = 7;

@Component({
  selector: 'app-contrata',
  imports: [DecimalPipe],
  templateUrl: './contrata.component.html',
  styleUrl: './contrata.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContrataComponent {
  private readonly store = inject(DemoStore);
  protected readonly bands = BANDS;
  protected readonly maxMessage = 360;
  /** Today in local time as yyyy-mm-dd, the format date inputs use. */
  protected readonly today = new Date().toLocaleDateString('sv-SE');

  protected readonly lineup = signal<Slot[]>([]);
  protected readonly message = signal('');
  protected readonly dragging = signal(false);
  protected readonly status = signal<'idle' | 'no-bands' | 'sent' | 'error'>('idle');

  protected readonly available = computed(() => {
    const used = new Set(this.lineup().map((slot) => slot.band.id));
    return BANDS.filter((band) => !used.has(band.id));
  });
  protected readonly blankRows = computed(() =>
    Array.from({ length: Math.max(0, POSTER_ROWS - this.lineup().length - (this.available().length ? 1 : 0)) }, (_, i) => i),
  );
  protected readonly total = computed(() => this.lineup().reduce((sum, slot) => sum + slot.band.price, 0));
  protected readonly offerTotal = computed(() => this.lineup().reduce((sum, slot) => sum + (slot.offer || 0), 0));

  /** Adds a band at the given row, or moves it there if it is already on the poster. */
  protected place(id: string, index = this.lineup().length): void {
    const band = BANDS.find((b) => b.id === id);
    if (!band) return;
    this.status.set('idle');
    this.lineup.update((slots) => {
      const slot = slots.find((s) => s.band.id === id) ?? { band, offer: band.price };
      const rest = slots.filter((s) => s.band.id !== id);
      rest.splice(index, 0, slot);
      return rest;
    });
  }

  protected remove(id: string): void {
    this.lineup.update((slots) => slots.filter((slot) => slot.band.id !== id));
  }

  protected setOffer(id: string, offer: number): void {
    this.lineup.update((slots) => slots.map((slot) => (slot.band.id === id ? { ...slot, offer } : slot)));
  }

  protected drag(event: DragEvent, id: string): void {
    event.dataTransfer?.setData('text/plain', id);
    this.dragging.set(true);
  }

  protected drop(event: DragEvent, index?: number): void {
    event.preventDefault();
    event.stopPropagation();
    this.dragging.set(false);
    this.place(event.dataTransfer?.getData('text/plain') ?? '', index);
  }

  /** The browser has already validated date, offers and message length. */
  protected async book(event: Event): Promise<void> {
    event.preventDefault();
    if (!this.lineup().length) {
      this.status.set('no-bands');
      return;
    }
    const form = event.target as HTMLFormElement;
    try {
      await this.store.proposals.add({
        bands: this.lineup().map(({ band, offer }) => ({ name: band.name, price: band.price, offer })),
        date: String(new FormData(form).get('date')),
        message: this.message().trim(),
        status: 'pending',
      });
    } catch {
      this.status.set('error');
      return;
    }
    form.reset();
    this.lineup.set([]);
    this.message.set('');
    this.status.set('sent');
  }
}
