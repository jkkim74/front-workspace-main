import { NgModule } from '@angular/core';
import { WjGridDetailModule } from '@grapecity/wijmo.angular2.grid.detail'; // Grid in Grid
import { WjChartModule } from '@grapecity/wijmo.angular2.chart'; // chart

// Com Module
import { CmmLibModule } from 'cmm-lib';	 
import { ComLibModule } from 'com-lib';	 
import { CmmModule } from '../cmm/cmm.module';

import { MainViewComponent } from './main-view/main-view.component';
import { PrivacyComponent } from './privacy/components/privacy.component';
import { SitemapComponent } from './sitemap/sitemap.component';
import { OgaPwdChkPopupComponent } from './popup/oga-pwd-chk-popup/oga-pwd-chk-popup.component';
import { OgaAprlAtrPopupComponent } from './popup/oga-aprl-atr-popup/oga-aprl-atr-popup.component';
import { OgaAprvHistPopupComponent } from './popup/oga-aprv-hist-popup/oga-aprv-hist-popup.component';
import { OgaAprvOrgnPopupComponent } from './popup/oga-aprv-orgn-popup/oga-aprv-orgn-popup.component';
import { OgaAprvRqstPopupComponent } from './popup/oga-aprv-rqst-popup/oga-aprv-rqst-popup.component';

@NgModule({
  imports: [
    WjGridDetailModule,
    WjChartModule, // chart
    /* App Module */
    CmmLibModule,
    ComLibModule,
    CmmModule
  ],
  declarations: [
    MainViewComponent,
    SitemapComponent,
    OgaPwdChkPopupComponent,
    OgaAprlAtrPopupComponent,
    OgaAprvHistPopupComponent,
    OgaAprvOrgnPopupComponent,
    OgaAprvRqstPopupComponent,
    PrivacyComponent
  ],
  exports: [
    WjGridDetailModule,
    WjChartModule, // chart
    CmmLibModule,
    ComLibModule,
    CmmModule
  ]
})
export class ComModule { }
