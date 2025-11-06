import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MainViewComponent, MainViewResolverService } from './com/main-view/main-view.component';
import { Error401Component } from 'cmm-lib';
import { Error500Component } from 'cmm-lib';
import { BlankPageComponent } from './cmm/layout/blank-page/blank-page.component';

import { CmmSessionGardService } from './cmm/services/cmm-session-gard.service';
import { CmmLoginComponent } from './cmm/layout/cmm-login/cmm-login.component';
import { CmmFindPasswordComponent } from './cmm/layout/cmm-find-password/cmm-find-password.component';
import { Error404ArpComponent } from 'projects/cmm-lib/src/lib/error-view/error-404-arp/error-404-arp.component';

const routes: Routes = [
  { path: 'main', component: MainViewComponent , resolve: {data: MainViewResolverService}, canActivate: [CmmSessionGardService] },
  
  { path: 'arp', loadChildren: () => import('./arp/arp.module').then(m => m.ArpModule)},
  { path: 'pot', loadChildren: () => import('./pot/pot.module').then(m => m.PotModule), canActivateChild: [CmmSessionGardService] },
  { path: 'sample', loadChildren: () => import('projects/sample/sample.module').then(m => m.SampleModule) },
  
  { path: 'error401', component: Error401Component },
  { path: 'errpage', component: Error404ArpComponent },
  { path: 'error500', component: Error500Component },
  { path: 'login', component: CmmLoginComponent },
  { path: 'findPassword', component: CmmFindPasswordComponent },
  { path: '', redirectTo: '/main', pathMatch: 'full' },
  { path: 'angular', redirectTo: '/main', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
