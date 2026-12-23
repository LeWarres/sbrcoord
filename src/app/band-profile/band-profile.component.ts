import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, input, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BANDS, findBand } from '../bands';
import { DemoStore } from '../demo-store';
import { Song } from '../lounge/songs';
import { TileComponent } from '../tile/tile.component';

@Component({
  selector: 'app-band-profile',
  imports: [RouterLink, TileComponent],
  templateUrl: './band-profile.component.html',
  styleUrl: './band-profile.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BandProfileComponent {
  /** Route parameter. */
  readonly id = input.required<string>();

  private readonly store = inject(DemoStore);
  protected readonly band = computed(() => BANDS.find((band) => band.id === this.id()));
  protected readonly singles = computed(() => this.store.songs().filter((song) => findBand(song.band)?.id === this.id()));
  protected readonly shows = computed(() => this.store.upcoming().filter((show) => findBand(show.band)?.id === this.id()));

  /** Source of the single that is sounding, if any. */
  protected readonly playing = signal<string | null>(null);
  protected readonly failed = signal(false);
  private readonly audio = viewChild.required<ElementRef<HTMLAudioElement>>('audio');

  /** Plays a single, or pauses it if it is already sounding. */
  protected toggle(song: Song): void {
    const el = this.audio().nativeElement;
    if (this.playing() === song.src) {
      el.pause();
      return;
    }
    this.failed.set(false);
    if (el.getAttribute('src') !== song.src) el.src = song.src;
    // Load failures also fire the error event, which shows the message.
    el.play().catch(() => undefined);
  }

  protected fail(): void {
    this.playing.set(null);
    this.failed.set(true);
  }
}
