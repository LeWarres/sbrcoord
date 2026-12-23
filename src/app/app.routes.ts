import { Routes } from '@angular/router';
import { AdminComponent } from './admin/admin.component';
import { BandProfileComponent } from './band-profile/band-profile.component';
import { ConocenosComponent } from './conocenos/conocenos.component';
import { ContrataComponent } from './contrata/contrata.component';
import { FechasComponent } from './fechas/fechas.component';
import { HomeComponent } from './home/home.component';
import { LoungeComponent } from './lounge/lounge.component';
import { MerchComponent } from './merch/merch.component';
import { UneteComponent } from './unete/unete.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Sabrok Records' },
  { path: 'descubre', component: LoungeComponent, title: 'Descubre | Sabrok Records' },
  { path: 'conocenos', component: ConocenosComponent, title: 'Conócenos | Sabrok Records' },
  { path: 'conocenos/:id', component: BandProfileComponent, title: 'Banda | Sabrok Records' },
  { path: 'contrata', component: ContrataComponent, title: 'Contrata | Sabrok Records' },
  { path: 'unete', component: UneteComponent, title: 'Únete | Sabrok Records' },
  { path: 'fechas', component: FechasComponent, title: 'Fechas | Sabrok Records' },
  { path: 'merch', component: MerchComponent, title: 'Merch | Sabrok Records' },
  { path: 'admin', component: AdminComponent, title: 'Administrador | Sabrok Records' },
  { path: '**', redirectTo: '' },
];
