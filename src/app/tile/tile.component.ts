import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Box with a photo behind its text; shows a red gradient when there is no photo. */
@Component({
  selector: 'app-tile',
  template: `<div class="photo" [style.background-image]="image() ? 'url(' + image() + ')' : null"></div><ng-content />`,
  styleUrl: './tile.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TileComponent {
  readonly image = input('');
}
