import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MainViewComponent, MainViewResolveService } from './main-view/main-view.component';
// import { BlankPageComponent } from '../cmm/layout/blank-page/blank-page.component';

import { SmpForm001Component } from './form/smp-form001/smp-form001.component';
import { SmpForm002Component, SmpForm002ResolveService } from './form/smp-form002/smp-form002.component';
import { SmpForm003Component, SmpForm003ResolveService } from './form/smp-form003/smp-form003.component';
import { SmpForm004Component } from './form/smp-form004/smp-form004.component';
import { SmpForm005Component, SmpForm005ResolveService } from './form/smp-form005/smp-form005.component';
import { SmpForm006Component, SmpForm006ResolveService } from './form/smp-form006/smp-form006.component';
import { SmpForm007Component, SmpForm007ResolveService } from './form/smp-form007/smp-form007.component';
import { SmpForm008Component } from './form/smp-form008/smp-form008.component';
import { SmpForm009Component } from './form/smp-form009/smp-form009.component';
import { SmpForm010Component } from './form/smp-form010/smp-form010.component';
import { SmpForm011Component, SmpForm011ResolveService } from './form/smp-form011/smp-form011.component';
import { SmpForm012Component, SmpForm012ResolveService } from './form/smp-form012/smp-form012.component';
import { SmpForm013Component } from './form/smp-form013/smp-form013.component';
import { SmpForm014Component } from './form/smp-form014/smp-form014.component';
import { SmpForm015Component, SmpForm015ResolveService } from './form/smp-form015/smp-form015.component';

import { SmpGrid001Component, SmpGrid001ResolveService } from './grid/smp-grid001/smp-grid001.component';
import { SmpGrid002Component, SmpGrid002ResolveService } from './grid/smp-grid002/smp-grid002.component';
import { SmpGrid003Component, SmpGrid003ResolveService } from './grid/smp-grid003/smp-grid003.component';
import { SmpGrid004Component, SmpGrid004ResolveService } from './grid/smp-grid004/smp-grid004.component';
import { SmpGrid005Component, SmpGrid005ResolveService } from './grid/smp-grid005/smp-grid005.component';
import { SmpGrid006Component, SmpGrid006ResolveService } from './grid/smp-grid006/smp-grid006.component';
import { SmpGrid007Component, SmpGrid007ResolveService } from './grid/smp-grid007/smp-grid007.component';
import { SmpGrid008Component, SmpGrid008ResolveService } from './grid/smp-grid008/smp-grid008.component';
import { SmpGrid009Component, SmpGrid009ResolveService } from './grid/smp-grid009/smp-grid009.component';
import { SmpGrid010Component, SmpGrid010ResolveService } from './grid/smp-grid010/smp-grid010.component';
import { SmpGrid011Component } from './grid/smp-grid011/smp-grid011.component';
import { SmpGrid012Component, SmpGrid012ResolveService } from './grid/smp-grid012/smp-grid012.component';
import { SmpGrid013Component, SmpGrid013ResolveService } from './grid/smp-grid013/smp-grid013.component';
import { SmpGrid014Component, SmpGrid014ResolveService } from './grid/smp-grid014/smp-grid014.component';
import { SmpGrid015Component, SmpGrid015ResolveService } from './grid/smp-grid015/smp-grid015.component';

import { SmpFile001Component, SmpFile001ResolveService } from './file/smp-file001/smp-file001.component';
import { SmpFile002Component, SmpFile002ResolveService } from './file/smp-file002/smp-file002.component';
import { SmpFile003Component } from './file/smp-file003/smp-file003.component';
// import { SmpFile004Component } from './file/smp-file004/smp-file004.component';

import { SmpTab001Component, SmpTab001ResolveService } from './tab/smp-tab001/smp-tab001.component';
import { SmpTab002Component, SmpTab002ResolveService } from './tab/smp-tab002/smp-tab002.component';
import { SmpTab003Component, SmpTab003ResolveService } from './tab/smp-tab003/smp-tab003.component';
import { SmpTab004Component, SmpTab004ResolveService } from './tab/smp-tab004/smp-tab004.component';
import { SmpTab005Component, SmpTab005ResolveService } from './tab/smp-tab005/smp-tab005.component';

import { SmpPopup001Component } from './popup/smp-popup001/smp-popup001.component';
import { SmpPopup002Component } from './popup/smp-popup002/smp-popup002.component';
import { SmpPopup003Component, SmpPopup003ResolveService } from './popup/smp-popup003/smp-popup003.component';
import { SmpPopup004Component } from './popup/smp-popup004/smp-popup004.component';
import { SmpPopup005Component } from './popup/smp-popup005/smp-popup005.component';

import { SmpEtc001Component } from './etc/smp-etc001/smp-etc001.component';
import { SmpEtc005Component } from './etc/smp-etc005/smp-etc005.component';
import { SmpEtc006Component } from './etc/smp-etc006/smp-etc006.component';
import { SmpEtc007Component } from './etc/smp-etc007/smp-etc007.component';
import { SmpEtc008Component } from './etc/smp-etc008/smp-etc008.component';

import { Chart001Component } from './chart/chart-001/chart-001.component';
import { Chart002Component } from './chart/chart-002/chart-002.component';
import { Chart003Component } from './chart/chart-003/chart-003.component';
import { Chart004Component } from './chart/chart-004/chart-004.component';
import { Chart005Component } from './chart/chart-005/chart-005.component';
import { Chart006Component } from './chart/chart-006/chart-006.component';
import { Chart007Component } from './chart/chart-007/chart-007.component';

import { Util001Component } from './util/util-001/util-001.component';
import { Util002Component } from './util/util-002/util-002.component';
import { Util003Component } from './util/util-003/util-003.component';
import { Util004Component } from './util/util-004/util-004.component';
import { Util005Component } from './util/util-005/util-005.component';

// import { CmmSessionGardService } from '../cmm/services/cmm-session-gard.service';
import { SmpPrint001Component } from './print/smp-print001/smp-print001.component';
import { SmpPrint002Component } from './print/smp-print002/smp-print002.component';

import { SmpComp001Component, SmpComp001ResolveService } from 'projects/sample/comp/smp-comp001/smp-comp001.component';
import { SmpComp002Component } from 'projects/sample/comp/smp-comp002/smp-comp002.component';

import { SmpSchdl001Component } from 'projects/sample/schdl/smp-schdl001/smp-schdl001.component';
import { SmpSchdl002Component } from 'projects/sample/schdl/smp-schdl002/smp-schdl002.component';
import { SmpSchdl003Component } from 'projects/sample/schdl/smp-schdl003/smp-schdl003.component';

import { SmpDynamic001Component, SmpDynamic001ResolveService } from 'projects/sample/dynamic/smp-dynamic001/smp-dynamic001.component';
import { SmpDynamic002Component, SmpDynamic002ResolveService } from 'projects/sample/dynamic/smp-dynamic002/smp-dynamic002.component';
import { SmpDynamic003Component, SmpDynamic003ResolveService } from 'projects/sample/dynamic/smp-dynamic003/smp-dynamic003.component';
import { SmpDynamic004Component, SmpDynamic004ResolveService } from 'projects/sample/dynamic/smp-dynamic004/smp-dynamic004.component';
import { SmpDynamic005Component, SmpDynamic005ResolveService } from 'projects/sample/dynamic/smp-dynamic005/smp-dynamic005.component';
import { SmpDynamic006Component, SmpDynamic006ResolveService } from 'projects/sample/dynamic/smp-dynamic006/smp-dynamic006.component';
import { SmpDynamic007Component, SmpDynamic007ResolveService } from 'projects/sample/dynamic/smp-dynamic007/smp-dynamic007.component';
import { SmpDynamic008Component, SmpDynamic008ResolveService } from 'projects/sample/dynamic/smp-dynamic008/smp-dynamic008.component';
import { SmpDynamic009Component, SmpDynamic009ResolveService } from 'projects/sample/dynamic/smp-dynamic009/smp-dynamic009.component';
import { SmpDynamic010Component, SmpDynamic010ResolveService } from './dynamic/smp-dynamic010/smp-dynamic010.component';

const routes: Routes = [
  { path: '', pathMatch: 'full', component: MainViewComponent, resolve: {data: MainViewResolveService} },
  { path: 'main', component: MainViewComponent, resolve: {data: MainViewResolveService} },
  // { path: 'blank', component: BlankPageComponent },

  { path: 'form/smp-form001', component: SmpForm001Component },
  { path: 'form/smp-form002', component: SmpForm002Component, resolve: {data: SmpForm002ResolveService} },
  { path: 'form/smp-form003', component: SmpForm003Component, resolve: {data: SmpForm003ResolveService} },
  { path: 'form/smp-form004', component: SmpForm004Component },
  { path: 'form/smp-form005', component: SmpForm005Component, resolve: {data: SmpForm005ResolveService} },
  { path: 'form/smp-form006', component: SmpForm006Component, resolve: {data: SmpForm006ResolveService} },
  { path: 'form/smp-form007', component: SmpForm007Component, resolve: {data: SmpForm007ResolveService} },
  { path: 'form/smp-form008', component: SmpForm008Component },
  { path: 'form/smp-form009', component: SmpForm009Component },
  { path: 'form/smp-form010', component: SmpForm010Component },
  { path: 'form/smp-form011', component: SmpForm011Component, resolve: {data: SmpForm011ResolveService} },
  { path: 'form/smp-form012', component: SmpForm012Component, resolve: {data: SmpForm012ResolveService} },
  { path: 'form/smp-form013', component: SmpForm013Component },
  { path: 'form/smp-form014', component: SmpForm014Component },
  { path: 'form/smp-form015', component: SmpForm015Component, resolve: {data: SmpForm015ResolveService} },
  
  { path: 'grid/smp-grid001', component: SmpGrid001Component, resolve: {data: SmpGrid001ResolveService} },
  { path: 'grid/smp-grid002', component: SmpGrid002Component, resolve: {data: SmpGrid002ResolveService} },
  { path: 'grid/smp-grid003', component: SmpGrid003Component, resolve: {data: SmpGrid003ResolveService} },
  { path: 'grid/smp-grid004', component: SmpGrid004Component, resolve: {data: SmpGrid004ResolveService} },
  { path: 'grid/smp-grid005', component: SmpGrid005Component, resolve: {data: SmpGrid005ResolveService} },
  { path: 'grid/smp-grid006', component: SmpGrid006Component, resolve: {data: SmpGrid006ResolveService} },
  { path: 'grid/smp-grid007', component: SmpGrid007Component, resolve: {data: SmpGrid007ResolveService} },
  { path: 'grid/smp-grid008', component: SmpGrid008Component, resolve: {data: SmpGrid008ResolveService} },
  { path: 'grid/smp-grid009', component: SmpGrid009Component, resolve: {data: SmpGrid009ResolveService} },
  { path: 'grid/smp-grid010', component: SmpGrid010Component, resolve: {data: SmpGrid010ResolveService} },
  { path: 'grid/smp-grid011', component: SmpGrid011Component },
  { path: 'grid/smp-grid012', component: SmpGrid012Component, resolve: {data: SmpGrid012ResolveService} },
  { path: 'grid/smp-grid013', component: SmpGrid013Component, resolve: {data: SmpGrid013ResolveService} },
  { path: 'grid/smp-grid014', component: SmpGrid014Component, resolve: {data: SmpGrid014ResolveService} },
  { path: 'grid/smp-grid015', component: SmpGrid015Component, resolve: {data: SmpGrid015ResolveService} },

  { path: 'file/smp-file001', component: SmpFile001Component, resolve: {data: SmpFile001ResolveService} },
  { path: 'file/smp-file002', component: SmpFile002Component, resolve: {data: SmpFile002ResolveService} },
  { path: 'file/smp-file003', component: SmpFile003Component },
  // { path: 'file/smp-file004', component: SmpFile004Component },

  { path: 'tab/smp-tab001', component: SmpTab001Component, resolve: {data: SmpTab001ResolveService} },
  { path: 'tab/smp-tab002', component: SmpTab002Component, resolve: {data: SmpTab002ResolveService} },
  { path: 'tab/smp-tab003', component: SmpTab003Component, resolve: {data: SmpTab003ResolveService} },
  { path: 'tab/smp-tab004', component: SmpTab004Component, resolve: {data: SmpTab004ResolveService} },
  { path: 'tab/smp-tab005', component: SmpTab005Component, resolve: {data: SmpTab005ResolveService} },

  { path: 'popup/smp-popup001', component: SmpPopup001Component },
  { path: 'popup/smp-popup002', component: SmpPopup002Component },
  { path: 'popup/smp-popup003', component: SmpPopup003Component, resolve: {data: SmpPopup003ResolveService} },
  { path: 'popup/smp-popup004', component: SmpPopup004Component },
  { path: 'popup/smp-popup005', component: SmpPopup005Component },

  { path: 'comp/smp-comp001', component: SmpComp001Component, resolve: {data: SmpComp001ResolveService} },
  { path: 'comp/smp-comp002', component: SmpComp002Component },

  { path: 'print/smp-print001', component: SmpPrint001Component },
  { path: 'print/smp-print002', component: SmpPrint002Component },

  { path: 'schdl/smp-schdl001', component: SmpSchdl001Component },
  { path: 'schdl/smp-schdl002', component: SmpSchdl002Component },
  { path: 'schdl/smp-schdl003', component: SmpSchdl003Component },

  { path: 'etc/smp-etc001', component: SmpEtc001Component },
  { path: 'etc/smp-etc005', component: SmpEtc005Component },
  { path: 'etc/smp-etc006', component: SmpEtc006Component },
  { path: 'etc/smp-etc007', component: SmpEtc007Component },
  { path: 'etc/smp-etc008', component: SmpEtc008Component },

  { path: 'chart/chart-001', component: Chart001Component },
  { path: 'chart/chart-002', component: Chart002Component },
  { path: 'chart/chart-003', component: Chart003Component },
  { path: 'chart/chart-004', component: Chart004Component },
  { path: 'chart/chart-005', component: Chart005Component },
  { path: 'chart/chart-006', component: Chart006Component },
  { path: 'chart/chart-007', component: Chart007Component },

  { path: 'util/util-001', component: Util001Component },
  { path: 'util/util-002', component: Util002Component },
  { path: 'util/util-003', component: Util003Component },
  { path: 'util/util-004', component: Util004Component },
  { path: 'util/util-005', component: Util005Component },

  { path: 'dynamic/smp-dynamic001', component: SmpDynamic001Component, resolve: {data: SmpDynamic001ResolveService} },
  { path: 'dynamic/smp-dynamic002', component: SmpDynamic002Component, resolve: {data: SmpDynamic002ResolveService} },
  { path: 'dynamic/smp-dynamic003', component: SmpDynamic003Component, resolve: {data: SmpDynamic003ResolveService} },
  { path: 'dynamic/smp-dynamic004', component: SmpDynamic004Component, resolve: {data: SmpDynamic004ResolveService} },
  { path: 'dynamic/smp-dynamic005', component: SmpDynamic005Component, resolve: {data: SmpDynamic005ResolveService} },
  { path: 'dynamic/smp-dynamic006', component: SmpDynamic006Component, resolve: {data: SmpDynamic006ResolveService} },
  { path: 'dynamic/smp-dynamic007', component: SmpDynamic007Component, resolve: {data: SmpDynamic007ResolveService} },
  { path: 'dynamic/smp-dynamic008', component: SmpDynamic008Component, resolve: {data: SmpDynamic008ResolveService} },
  { path: 'dynamic/smp-dynamic009', component: SmpDynamic009Component, resolve: {data: SmpDynamic009ResolveService} },
  { path: 'dynamic/smp-dynamic010', component: SmpDynamic010Component, resolve: {data: SmpDynamic010ResolveService} }

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class SampleRoutingModule { }
