import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { AdminComponent } from './admin/admin.component';
import { BandProfileComponent } from './band-profile/band-profile.component';
import { ContrataComponent } from './contrata/contrata.component';
import { DemoStore } from './demo-store';
import { FechasComponent } from './fechas/fechas.component';
import { HomeComponent } from './home/home.component';
import { LoungeComponent } from './lounge/lounge.component';
import { SONGS } from './lounge/songs';

async function until(done: () => boolean): Promise<void> {
  while (!done()) await new Promise((resolve) => setTimeout(resolve, 10));
}

describe('site', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter(routes, withComponentInputBinding())] }));

  it('renders header and footer', () => {
    const el: HTMLElement = TestBed.createComponent(AppComponent).nativeElement;
    expect(el.querySelector('app-header')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
  });

  it('lists every show and opens the doors', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/', HomeComponent);
    const el = harness.routeNativeElement!;
    expect(el.querySelectorAll('app-tile').length).toBe(TestBed.inject(DemoStore).upcoming().length);

    el.querySelector<HTMLButtonElement>('.discover')!.click();
    harness.detectChanges();
    expect(el.querySelector('.doors')!.classList).toContain('open');
  });

  it('wraps around when changing songs', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/descubre', LoungeComponent);
    const el = harness.routeNativeElement!;
    const title = () => el.querySelector('h2')!.textContent;

    el.querySelector<HTMLButtonElement>('[aria-label="Canción anterior"]')!.click();
    harness.detectChanges();
    expect(title()).toBe(SONGS[SONGS.length - 1].title);

    el.querySelector<HTMLButtonElement>('[aria-label="Canción siguiente"]')!.click();
    harness.detectChanges();
    expect(title()).toBe(SONGS[0].title);
  });

  it('filters dates by day and country, soonest first', async () => {
    const show = (country: string, isoDate: string) => ({ band: 'X', venue: 'Y', country, isoDate, date: isoDate, image: '' });
    TestBed.overrideProvider(DemoStore, {
      useValue: { upcoming: signal([show('México', '2030-01-01'), show('Chile', '2030-02-01'), show('México', '2030-03-01')]) },
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/fechas', FechasComponent);
    const el = harness.routeNativeElement!;
    const dates = () => [...el.querySelectorAll('time')].map((time) => time.dateTime);
    expect(dates()).toEqual(['2030-01-01', '2030-02-01', '2030-03-01']);

    const country = el.querySelector('select')!;
    country.value = 'México';
    country.dispatchEvent(new Event('change'));
    harness.detectChanges();
    expect(dates()).toEqual(['2030-01-01', '2030-03-01']);

    const from = el.querySelector('input')!;
    from.value = '2030-01-02';
    from.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(dates()).toEqual(['2030-03-01']);
  });

  it('plays and pauses a single from the band profile', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conocenos/deathmask', BandProfileComponent);
    const el = harness.routeNativeElement!;
    const audio = el.querySelector('audio')!;
    const play = spyOn(audio, 'play').and.resolveTo();
    const pause = spyOn(audio, 'pause');
    const single = el.querySelector<HTMLButtonElement>('.tiles button')!;

    single.click();
    expect(play).toHaveBeenCalledTimes(1);
    expect(audio.getAttribute('src')).toBe(SONGS[0].src);

    audio.dispatchEvent(new Event('play'));
    harness.detectChanges();
    expect(single.getAttribute('aria-label')).toContain('Pausar');
    single.click();
    expect(pause).toHaveBeenCalledTimes(1);
  });

  it('totals prices and offers separately and only books with bands', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/contrata', ContrataComponent);
    const el = harness.routeNativeElement!;
    const text = (selector: string) => el.querySelector(selector)!.textContent!.trim();
    const submit = () => {
      el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
      harness.detectChanges();
    };

    submit();
    expect(text('.status')).toContain('Agrega al menos una banda');

    for (let i = 0; i < 2; i++) {
      el.querySelector<HTMLElement>('.bands li')!.click();
      harness.detectChanges();
    }
    const total = text('dl .total dd');
    expect(text('output')).toBe(total);

    const offer = el.querySelector<HTMLInputElement>('.offer input')!;
    const expected = 1 + Number(el.querySelectorAll<HTMLInputElement>('.offer input')[1].value);
    offer.value = '1';
    offer.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(text('dl .total dd')).toBe(total);
    expect(text('output')).toBe('$' + expected.toLocaleString('en-US'));

    const store = TestBed.inject(DemoStore);
    submit();
    await until(() => store.proposals.items().length > 0);
    await harness.fixture.whenStable();
    harness.detectChanges();
    expect(text('.status')).toBe('Se mandó tu propuesta de Bookeo');

    await harness.navigateByUrl('/admin', AdminComponent);
    harness.routeNativeElement!.querySelector<HTMLButtonElement>('.proposal .primary')!.click();
    await until(() => store.proposals.items().at(-1)!.status === 'accepted');
    harness.detectChanges();
    expect(harness.routeNativeElement!.querySelector('.proposal')!.textContent).toContain('Aceptada');
    for (const { id } of store.proposals.items()) await store.proposals.remove(id);
  });
});
