import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { DemoStore } from '../demo-store';

@Component({
  selector: 'app-merch',
  imports: [DecimalPipe],
  templateUrl: './merch.component.html',
  styleUrl: './merch.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MerchComponent {
  protected readonly products = inject(DemoStore).products;
}
