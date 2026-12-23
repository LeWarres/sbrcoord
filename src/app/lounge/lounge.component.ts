import { ChangeDetectionStrategy, Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { findBand } from '../bands';
import { DemoStore } from '../demo-store';

@Component({
  selector: 'app-lounge',
  templateUrl: './lounge.component.html',
  styleUrl: './lounge.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoungeComponent {
  private readonly songs = inject(DemoStore).songs;
  private readonly index = signal(0);
  protected readonly song = computed(() => this.songs()[this.index()]);
  protected readonly socials = computed(() => findBand(this.song().band)?.socials ?? []);
  protected readonly playing = signal(false);
  protected readonly failed = signal(false);
  protected readonly time = signal(0);
  protected readonly duration = signal(0);
  protected readonly volume = signal(0.8);
  protected readonly muted = signal(false);
  private readonly audio = viewChild.required<ElementRef<HTMLAudioElement>>('audio');

  protected change(step: 1 | -1): void {
    const count = this.songs().length;
    if (count < 2) return;
    this.failed.set(false);
    this.time.set(0);
    this.duration.set(0);
    this.index.update((i) => (i + step + count) % count);
  }

  protected toggle(): void {
    const el = this.audio().nativeElement;
    // A rejected play() also fires the error event, which shows the message.
    if (el.paused) el.play().catch(() => this.playing.set(false));
    else el.pause();
  }

  /** A new source starts paused, so resume if the previous song was playing. */
  protected loaded(): void {
    const el = this.audio().nativeElement;
    this.duration.set(el.duration);
    if (this.playing()) el.play().catch(() => this.playing.set(false));
  }

  protected ended(): void {
    if (this.songs().length < 2) return;
    this.playing.set(true);
    this.change(1);
  }

  protected fail(): void {
    this.playing.set(false);
    this.failed.set(true);
  }

  protected seek(seconds: number): void {
    const time = Math.min(Math.max(seconds, 0), this.duration());
    this.audio().nativeElement.currentTime = time;
    this.time.set(time);
  }

  protected setVolume(value: number): void {
    this.volume.set(value);
    this.muted.set(value === 0);
  }

  protected clock(seconds: number): string {
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
  }
}
