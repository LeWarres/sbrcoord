import { ChangeDetectionStrategy, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DemoStore } from '../demo-store';
import { TileComponent } from '../tile/tile.component';

@Component({
  selector: 'app-home',
  imports: [TileComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  protected readonly shows = inject(DemoStore).upcoming;
  protected readonly doorsOpen = signal(false);
  private readonly router = inject(Router);
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');

  /** Moves one page of cards and wraps around at either end. */
  protected move(direction: 1 | -1): void {
    const el = this.track().nativeElement;
    const max = el.scrollWidth - el.clientWidth;
    const atEdge = direction === 1 ? el.scrollLeft >= max - 2 : el.scrollLeft <= 2;
    const left = atEdge ? (direction === 1 ? 0 : max) : el.scrollLeft + direction * el.clientWidth;
    el.scrollTo({ left });
  }

  /** Plays the walk-in animation; its animationend event calls enter(). */
  protected openDoors(): void {
    this.doorsOpen.set(true);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.enter();
  }

  protected enter(): void {
    this.router.navigateByUrl('/descubre');
  }
}
