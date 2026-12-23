import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { findBand } from '../bands';
import { DemoStore } from '../demo-store';

@Component({
  selector: 'app-fechas',
  imports: [RouterLink],
  templateUrl: './fechas.component.html',
  styleUrl: './fechas.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FechasComponent {
  private readonly all = inject(DemoStore).upcoming;
  protected readonly findBand = findBand;
  protected readonly today = new Date().toLocaleDateString('sv-SE');

  /** yyyy-mm-dd, or empty for any date. */
  protected readonly from = signal('');
  /** Empty for every country. */
  protected readonly country = signal('');

  protected readonly countries = computed(() =>
    [...new Set(this.all().map((show) => show.country))].filter(Boolean).sort((a, b) => a.localeCompare(b, 'es')),
  );
  /** Keeps the store's order: soonest first. */
  protected readonly shows = computed(() =>
    this.all().filter((show) => show.isoDate >= this.from() && (!this.country() || show.country === this.country())),
  );

  protected clear(): void {
    this.from.set('');
    this.country.set('');
  }
}
