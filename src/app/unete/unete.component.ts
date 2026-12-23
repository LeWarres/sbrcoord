import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-unete',
  templateUrl: './unete.component.html',
  styleUrl: './unete.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UneteComponent {
  protected readonly sent = signal(false);

  /** The browser has already validated the fields. */
  protected send(event: Event): void {
    event.preventDefault();
    // ponytail: demo only, the data is discarded on purpose. Send it here before going live.
    (event.target as HTMLFormElement).reset();
    this.sent.set(true);
  }
}
