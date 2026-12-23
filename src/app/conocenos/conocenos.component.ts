import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BANDS, findBand } from '../bands';
import { DemoStore } from '../demo-store';
import { TileComponent } from '../tile/tile.component';

@Component({
  selector: 'app-conocenos',
  imports: [NgTemplateOutlet, RouterLink, TileComponent],
  templateUrl: './conocenos.component.html',
  styleUrl: './conocenos.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConocenosComponent {
  protected readonly newBands = BANDS.filter((band) => band.isNew);
  protected readonly signedBands = BANDS;
  protected readonly shows = inject(DemoStore).upcoming;
  protected readonly findBand = findBand;
}
