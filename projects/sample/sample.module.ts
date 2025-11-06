import { NgModule } from '@angular/core';
import { WjChartRadarModule } from '@grapecity/wijmo.angular2.chart.radar'; // radar chart
import { WjGaugeModule } from '@grapecity/wijmo.angular2.gauge'; // guage chart
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { ComModule } from 'comModule';

import { SampleRoutingModule } from 'projects/sample/sample-routing.module';
import { MainViewComponent } from 'projects/sample/main-view/main-view.component';

import { SmpForm001Component } from 'projects/sample/form/smp-form001/smp-form001.component';
import { SmpForm002Component, SmpForm002ResolveService } from 'projects/sample/form/smp-form002/smp-form002.component';
import { SmpForm003Component, SmpForm003ResolveService } from 'projects/sample/form/smp-form003/smp-form003.component';
import { SmpForm004Component } from 'projects/sample/form/smp-form004/smp-form004.component';
import { SmpForm005Component, SmpForm005ResolveService } from 'projects/sample/form/smp-form005/smp-form005.component';
import { SmpForm006Component, SmpForm006ResolveService } from 'projects/sample/form/smp-form006/smp-form006.component';
import { SmpForm007Component, SmpForm007ResolveService } from 'projects/sample/form/smp-form007/smp-form007.component';
import { SmpForm008Component } from 'projects/sample/form/smp-form008/smp-form008.component';
import { SmpForm009Component } from 'projects/sample/form/smp-form009/smp-form009.component';
import { SmpForm010Component } from 'projects/sample/form/smp-form010/smp-form010.component';
import { SmpForm011Component, SmpForm011ResolveService } from 'projects/sample/form/smp-form011/smp-form011.component';
import { SmpForm012Component, SmpForm012ResolveService } from 'projects/sample/form/smp-form012/smp-form012.component';
import { SmpForm013Component } from 'projects/sample/form/smp-form013/smp-form013.component';
import { SmpForm014Component } from 'projects/sample/form/smp-form014/smp-form014.component';
import { SmpForm015Component, SmpForm015ResolveService } from 'projects/sample/form/smp-form015/smp-form015.component';

import { SmpGrid001Component, SmpGrid001ResolveService } from 'projects/sample/grid/smp-grid001/smp-grid001.component';
import { SmpGrid002Component, SmpGrid002ResolveService } from 'projects/sample/grid/smp-grid002/smp-grid002.component';
import { SmpGrid003Component, SmpGrid003ResolveService } from 'projects/sample/grid/smp-grid003/smp-grid003.component';
import { SmpGrid004Component, SmpGrid004ResolveService } from 'projects/sample/grid/smp-grid004/smp-grid004.component';
import { SmpGrid005Component, SmpGrid005ResolveService } from 'projects/sample/grid/smp-grid005/smp-grid005.component';
import { SmpGrid006Component, SmpGrid006ResolveService } from 'projects/sample/grid/smp-grid006/smp-grid006.component';
import { SmpGrid007Component, SmpGrid007ResolveService } from 'projects/sample/grid/smp-grid007/smp-grid007.component';
import { SmpGrid008Component, SmpGrid008ResolveService } from 'projects/sample/grid/smp-grid008/smp-grid008.component';
import { SmpGrid009Component, SmpGrid009ResolveService } from 'projects/sample/grid/smp-grid009/smp-grid009.component';
import { SmpGrid010Component, SmpGrid010ResolveService } from 'projects/sample/grid/smp-grid010/smp-grid010.component';
import { SmpGrid011Component } from 'projects/sample/grid/smp-grid011/smp-grid011.component';
import { SmpGrid012Component, SmpGrid012ResolveService } from 'projects/sample/grid/smp-grid012/smp-grid012.component';
import { SmpGrid013Component, SmpGrid013ResolveService } from 'projects/sample/grid/smp-grid013/smp-grid013.component';
import { SmpGrid014Component, SmpGrid014ResolveService } from 'projects/sample/grid/smp-grid014/smp-grid014.component';
import { SmpGrid015Component, SmpGrid015ResolveService } from 'projects/sample/grid/smp-grid015/smp-grid015.component';

import { SmpFile001Component, SmpFile001ResolveService } from 'projects/sample/file/smp-file001/smp-file001.component';
import { SmpFile002Component, SmpFile002ResolveService } from 'projects/sample/file/smp-file002/smp-file002.component';
import { SmpFile003Component } from 'projects/sample/file/smp-file003/smp-file003.component';
// import { SmpFile004Component } from 'projects/sample/file/smp-file004/smp-file004.component';

import { SmpTab001Component, SmpTab001ResolveService } from 'projects/sample/tab/smp-tab001/smp-tab001.component';
import { SmpTab002Component, SmpTab002ResolveService } from 'projects/sample/tab/smp-tab002/smp-tab002.component';
import { SmpTab003Component, SmpTab003ResolveService } from 'projects/sample/tab/smp-tab003/smp-tab003.component';
import { SmpTab004Component, SmpTab004ResolveService } from 'projects/sample/tab/smp-tab004/smp-tab004.component';
import { SmpTab005Component, SmpTab005ResolveService } from 'projects/sample/tab/smp-tab005/smp-tab005.component';

import { SmpPopup001Component } from 'projects/sample/popup/smp-popup001/smp-popup001.component';
import { SmpPopup002Component } from 'projects/sample/popup/smp-popup002/smp-popup002.component';
import { SmpPopup003Component, SmpPopup003ResolveService } from 'projects/sample/popup/smp-popup003/smp-popup003.component';
import { SmpPopup004Component } from 'projects/sample/popup/smp-popup004/smp-popup004.component';
import { SmpPopup005Component } from 'projects/sample/popup/smp-popup005/smp-popup005.component';

import { SmpEtc001Component } from 'projects/sample/etc/smp-etc001/smp-etc001.component';
import { SmpEtc005Component } from 'projects/sample/etc/smp-etc005/smp-etc005.component';
import { SmpEtc006Component } from 'projects/sample/etc/smp-etc006/smp-etc006.component';
import { SmpEtc007Component } from 'projects/sample/etc/smp-etc007/smp-etc007.component';
import { SmpEtc008Component } from 'projects/sample/etc/smp-etc008/smp-etc008.component';

import { Chart001Component } from 'projects/sample/chart/chart-001/chart-001.component';
import { Chart002Component } from 'projects/sample/chart/chart-002/chart-002.component';
import { Chart003Component } from 'projects/sample/chart/chart-003/chart-003.component';
import { Chart004Component } from 'projects/sample/chart/chart-004/chart-004.component';
import { Chart005Component } from 'projects/sample/chart/chart-005/chart-005.component';
import { Chart006Component } from 'projects/sample/chart/chart-006/chart-006.component';
import { Chart007Component } from 'projects/sample/chart/chart-007/chart-007.component';

import { Util001Component } from 'projects/sample/util/util-001/util-001.component';
import { Util002Component } from 'projects/sample/util/util-002/util-002.component';
import { Util003Component } from 'projects/sample/util/util-003/util-003.component';
import { Util004Component } from 'projects/sample/util/util-004/util-004.component';
import { Util005Component } from 'projects/sample/util/util-005/util-005.component';

// MainView Component
import { MarketPopupComponent } from 'projects/sample/com/popup/market-popup/market-popup.component';
import { CstmPopupComponent } from 'projects/sample/com/popup/cstm-popup/cstm-popup.component';
import { CountryPopupComponent } from 'projects/sample/com/popup/country-popup/country-popup.component';
import { CompanyPopupComponent } from 'projects/sample/com/popup/company-popup/company-popup.component';
import { WarehousePopupComponent } from 'projects/sample/com/popup/warehouse-popup/warehouse-popup.component';
import { CommodityPopupComponent } from 'projects/sample/com/popup/commodity-popup/commodity-popup.component';
import { ApcPopupComponent } from 'projects/sample/com/popup/apc-popup/apc-popup.component';

// Print
import { SmpPrint001Component } from 'projects/sample/print/smp-print001/smp-print001.component';
import { SmpPrint002Component } from 'projects/sample/print/smp-print002/smp-print002.component';
import { RtClri0103013s01Component } from 'projects/sample/com/print/rt-clri-0103-013s01/rt-clri-0103-013s01.component';
import { RtClri0107017s01Component } from './com/print/rt-clri-0107-017s01/rt-clri-0107-017s01.component';
import { RtPoti0401004q01Component } from 'projects/sample/com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { RtPotg0201004s01Component } from 'projects/sample/com/print/rt-potg-0201-004s01/rt-potg-0201-004s01.component';
import { RtHtml0101Component } from 'projects/sample/com/print/rt-html0101/rt-html0101.component';
import { RtPdf0101Component } from 'projects/sample/com/print/rt-pdf0101/rt-pdf0101.component';
import { RtPdf0102Component } from 'projects/sample/com/print/rt-pdf0102/rt-pdf0102.component';

import { SmpComp001Component, SmpComp001ResolveService } from 'projects/sample/comp/smp-comp001/smp-comp001.component';
import { SmpComp002Component } from 'projects/sample/comp/smp-comp002/smp-comp002.component';
import { SmpExportGridComponent } from 'projects/sample/shared/component/smp-export-grid/smp-export-grid.component';
import { SmpExportDetlComponent } from 'projects/sample/shared/component/smp-export-detl/smp-export-detl.component';
import { SmpLoadGridComponent } from 'projects/sample/shared/component/smp-load-grid/smp-load-grid.component';
import { SmpLoadDetlComponent } from 'projects/sample/shared/component/smp-load-detl/smp-load-detl.component';

import { SmpSchdl001Component } from 'projects/sample/schdl/smp-schdl001/smp-schdl001.component';
import { SmpSchdl002Component } from 'projects/sample/schdl/smp-schdl002/smp-schdl002.component';
import { SmpSchdl003Component } from 'projects/sample/schdl/smp-schdl003/smp-schdl003.component';
import { SmpSchdlPopupComponent } from 'projects/sample/com/popup/smp-schdl-popup/smp-schdl-popup.component';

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
import { RtClre0101001s01Component } from './com/print/rt-clre-0101-001s01/rt-clre-0101-001s01.component';
import { RtPoti0122004a01Component } from './com/print/rt-poti-0122-004a01/rt-poti-0122-004a01.component';
import { RtClri0103017s01Component } from './com/print/rt-clri-0103-017s01/rt-clri-0103-017s01.component';  
import { RtClri0103019s01Component } from './com/print/rt-clri-0103-019s01/rt-clri-0103-019s01.component'; 

@NgModule({
  imports: [
    WjChartRadarModule, // radar chart
    WjGaugeModule, // guage chart
    SlickCarouselModule,
    /* App Module */
    SampleRoutingModule,
    ComModule
  ],
  declarations: [
    MainViewComponent,

    SmpForm001Component,
    SmpForm002Component,
    SmpForm003Component,
    SmpForm004Component,
    SmpForm005Component,
    SmpForm006Component,
    SmpForm007Component,
    SmpForm008Component,
    SmpForm009Component,
    SmpForm010Component,
    SmpForm011Component,
    SmpForm012Component,
    SmpForm013Component,
    SmpForm014Component,
    SmpForm015Component,

    SmpGrid001Component,
    SmpGrid002Component,
    SmpGrid003Component,
    SmpGrid004Component,
    SmpGrid005Component,
    SmpGrid006Component,
    SmpGrid007Component,
    SmpGrid008Component,
    SmpGrid009Component,
    SmpGrid010Component,
    SmpGrid011Component,
    SmpGrid012Component,
    SmpGrid013Component,
    SmpGrid014Component,
    SmpGrid015Component,

    SmpFile001Component,
    SmpFile002Component,
    SmpFile003Component,
    // SmpFile004Component,

    SmpTab001Component,
    SmpTab002Component,
    SmpTab003Component,
    SmpTab004Component,
    SmpTab005Component,

    SmpPopup001Component,
    SmpPopup002Component,
    SmpPopup003Component,
    SmpPopup004Component,
    SmpPopup005Component,

    SmpEtc001Component,
    SmpEtc005Component,
    SmpEtc006Component,
    SmpEtc007Component,
    SmpEtc008Component,
    
    Chart001Component,
    Chart002Component,
    Chart003Component,
    Chart004Component,
    Chart005Component,
    Chart006Component,
    Chart007Component,

    Util001Component,
    Util002Component,
    Util003Component,
    Util004Component,
    Util005Component,
    
    // MainView Component
    MarketPopupComponent,
    CstmPopupComponent,
    CountryPopupComponent,
    CompanyPopupComponent,
    WarehousePopupComponent,
    CommodityPopupComponent,
    ApcPopupComponent,
    
    RtClre0101001s01Component,
    RtClri0103013s01Component,
    RtClri0107017s01Component,
    RtPoti0401004q01Component,
    RtPotg0201004s01Component,
    RtPoti0122004a01Component,
    RtClri0103017s01Component,
    RtClri0103019s01Component,
    
    // Editor001Component,
    SmpPrint001Component,
    SmpPrint002Component,
    RtHtml0101Component,
    RtPdf0101Component,
    RtPdf0102Component,

    SmpComp001Component,
    SmpComp002Component,
    SmpExportGridComponent,
    SmpExportDetlComponent,
    SmpLoadGridComponent,
    SmpLoadDetlComponent,

    SmpSchdl001Component,
    SmpSchdl002Component,
    SmpSchdl003Component,
    SmpSchdlPopupComponent,

    SmpDynamic001Component,
    SmpDynamic002Component,
    SmpDynamic003Component,
    SmpDynamic004Component,
    SmpDynamic005Component,
    SmpDynamic006Component,
    SmpDynamic007Component,
    SmpDynamic008Component,
    SmpDynamic009Component,
    SmpDynamic010Component
  ],  
  exports: [
    SmpPrint001Component,
    SmpPrint002Component,
    SmpExportGridComponent,
    SmpExportDetlComponent,
  ],
  providers: [
    SmpForm002ResolveService,
    SmpForm003ResolveService,
    SmpForm005ResolveService,
    SmpForm006ResolveService,
    SmpForm007ResolveService,
    SmpForm011ResolveService,
    SmpForm012ResolveService,
    SmpForm015ResolveService,

    SmpGrid001ResolveService,
    SmpGrid002ResolveService,
    SmpGrid003ResolveService,
    SmpGrid004ResolveService,
    SmpGrid005ResolveService,
    SmpGrid006ResolveService,
    SmpGrid007ResolveService,
    SmpGrid008ResolveService,
    SmpGrid009ResolveService,
    SmpGrid010ResolveService,
    SmpGrid012ResolveService,
    SmpGrid013ResolveService,
    SmpGrid014ResolveService,
    SmpGrid015ResolveService,

    SmpFile001ResolveService,
    SmpFile002ResolveService,

    SmpTab001ResolveService,
    SmpTab002ResolveService,
    SmpTab003ResolveService,
    SmpTab004ResolveService,
    SmpTab005ResolveService,
    
    SmpPopup003ResolveService,
    
    // MainViewResolveService
    SmpComp001ResolveService,

    SmpDynamic001ResolveService,
    SmpDynamic002ResolveService,
    SmpDynamic003ResolveService,
    SmpDynamic004ResolveService,
    SmpDynamic005ResolveService,
    SmpDynamic006ResolveService,
    SmpDynamic007ResolveService,
    SmpDynamic008ResolveService,
    SmpDynamic009ResolveService,
    SmpDynamic010ResolveService,
  ]
})
export class SampleModule { }
