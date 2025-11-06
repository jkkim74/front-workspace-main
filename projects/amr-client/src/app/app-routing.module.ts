import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MainViewComponent, MainViewResolverService } from './com/main-view/main-view.component';
import { Error401Component } from 'cmm-lib';
import { Error404Component } from 'cmm-lib';
import { Error500Component } from 'cmm-lib';
import { BlankPageComponent } from './cmm/layout/blank-page/blank-page.component';

import { CmmSessionGardService } from './cmm/services/cmm-session-gard.service';
import { PrivacyComponent } from './com/privacy/components/privacy.component';
import { SitemapComponent } from './com/sitemap/sitemap.component'; 

const routes: Routes = [
  // { path: '', component: HomeComponent },
  // { path: '**', redirectTo: '/', pathMatch: 'full' },
  { path: 'main', component: MainViewComponent , resolve: {data: MainViewResolverService}, canActivate: [CmmSessionGardService] },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'sitemap', component: SitemapComponent },
  
  { path: 'pot', loadChildren: () => import('./pot/pot.module').then(m => m.PotModule), canActivateChild: [CmmSessionGardService] },
  { path: 'rtm', loadChildren: () => import('./rtm/rtm.module').then(m => m.RtmModule), canActivateChild: [CmmSessionGardService] },
  { path: 'sample', loadChildren: () => import('projects/sample/sample.module').then(m => m.SampleModule) },
  
  { path: 'error401', component: Error401Component },
  { path: 'error404', component: Error404Component },
  { path: 'error500', component: Error500Component },
  { path: 'login', component: BlankPageComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'angular', redirectTo: '/login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
