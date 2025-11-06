import { NgModule, LOCALE_ID } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LocationStrategy } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { enableProdMode } from '@angular/core';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { ToastrModule } from 'ngx-toastr';
// App Module
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { WildcardRoutingModule } from './wildcard-routing.module';
import { CmmLibModule } from 'cmm-lib';
import { CmmModule } from './cmm/cmm.module';
import { ComModule } from './com/com.module';

import { WjInputModule } from '@grapecity/wijmo.angular2.input';
import { WjChartModule } from '@grapecity/wijmo.angular2.chart';
import { WjGaugeModule } from '@grapecity/wijmo.angular2.gauge';
import { WjGridModule } from '@grapecity/wijmo.angular2.grid';
import { WjChartAnimationModule } from '@grapecity/wijmo.angular2.chart.animation';



// locale data
import { LocaleConstants, CmmLocaleService, getLocaleFactory, createTranslateLoader } from 'cmm-lib';
import { APP_BASE_HREF, registerLocaleData } from '@angular/common';
import localeKo from '@angular/common/locales/ko';
import localeEs from '@angular/common/locales/es';
import * as wjcCore from '@grapecity/wijmo';
import { environment } from '../environments/environment';
import { DynamicComponentService } from './com/main-view/services/dynamic-component.service';
import { GridComponent } from './com/main-view/components/grid.component';
import { BarChartComponent } from './com/main-view/components/bar-chart.component';
import { BlankComponent } from './com/main-view/components/blank.component';
import { BubbleChartComponent } from './com/main-view/components/bubble-chart.component';
import { BulletGraphComponent } from './com/main-view/components/bullet-graph.component';
import { ColumnChartComponent } from './com/main-view/components/column-chart.component';
import { LineChartComponent } from './com/main-view/components/line-chart.component';
import { LinearGaugeComponent } from './com/main-view/components/linear-gauge.component';
import { RadialGaugeComponent, RadialGaugeResolveService } from './com/main-view/components/radial-gauge.component';

registerLocaleData(localeKo);
registerLocaleData(localeEs);

@NgModule({
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: createTranslateLoader,
        deps: [HttpClient]
      }
    }),
    /* UI Module */
    ToastrModule.forRoot({
      timeOut: 5000,
      positionClass: 'toast-top-right',
      preventDuplicates: false,
      enableHtml: true,
      closeButton: true
    }),
    /* App Module */
    AppRoutingModule,
    CmmLibModule,
    CmmModule.forRoot(),
    ComModule,

    /* last position */
    WildcardRoutingModule,


    BrowserModule,
    AppRoutingModule,
    WjInputModule,
    WjChartModule,
    WjGridModule,
    WjGaugeModule,
    WjChartAnimationModule
  ],
  declarations: [
    AppComponent,


    AppComponent,
    BarChartComponent,
    GridComponent,
    RadialGaugeComponent,
    LinearGaugeComponent,
    ColumnChartComponent,
    LineChartComponent,
    BubbleChartComponent,
    BulletGraphComponent,
    BlankComponent
  ],
  providers: [
    { provide: APP_BASE_HREF, useValue: '/amr' },
    CmmLocaleService,
    DynamicComponentService,
    RadialGaugeResolveService,
    { provide: LOCALE_ID, useFactory: getLocaleFactory }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
  constructor(
    private location: LocationStrategy
  ) {
    LocaleConstants.contextRoot = this.location.getBaseHref(); // '/amr'
    // const WIJMO_LICENSEKEY = environment.wijmo_licenseKey;
    const WIJMO_LICENSEKEY = 'yyg.go.kr,www.yyg.go.kr,usc.go.kr,www.usc.go.kr,chilgok.go.kr,www.chilgok.go.kr,cheongdo.go.kr,www.cheongdo.go.kr,yyg.go.kr|www.yyg.go.kr|usc.go.kr|www.usc.go.kr|chilgok.go.kr|www.chilgok.go.kr|cheongdo.go.kr|www.cheongdo.go.kr,585244428264373#B01MJQDNyUDO5IiOiQWSiwSfdtlOicGbmJCLiIjdzIDMyIiOiIXZ6JCLlNHbhZmOiI7ckJye0ICbuFkI1pjIEJCLi4TPnJVVFdWOw3CN48GWYVDMH3mQ8p4KUlUO7F4Zy3UT5BTcwZjTkJ4cwp5UZ3SdmNmTO36MVdENSF7dIpWbwBXUvQHZNhEVyFmYv8UYBp7Z7MVe5FjUX34N4EERGhXbvcUVB54aClDR7k6QFp7T4wGa5dzSxdETRNWRyZlVTBXTrdFezkUSyEna9kWU4cWa844UP3CaBdWSrBVYPJ7KRFlW6JEbI3SZ4EDZvV4R5VEW8clUYJkc8tCOXFFVXJGMuBlNzMzRxM4aPZWVk9kYLlmbLdUcBp4UvZkV9YTdQtGN8FnSwkneLxUcTZWM7YjZa9kZTVUe0ZXYycVVwZjWMJHU5clSJN6YEhWTidjR5MjVOZ4M79WVDVTOHlTMxUjVJJTOhl4Nud6LBZVdCdlbLd5K526cKJ5KWVVRZJkVsNVSFtWeBZVU8kEczFlZzsUTEZlcZVUU4dEUiojITJCLiI4NzYkR6IkI0ICSiwCO9UjM6ITOzcTM0IicfJye#4Xfd5nIJBjMSJiOiMkIsIibvl6cuVGd8VEIgQXZlh6U8VGbGBybtpWaXJiOi8kI1xSfiUTSOFlI0IyQiwiIu3Waz9WZ4hXRgAicldXZpZFdy3GclJFIv5mapdlI0IiTisHL3JyS7gDSiojIDJCLi86bpNnblRHeFBCI73mUpRHb55EIv5mapdlI0IiTisHL3JCNGZDRiojIDJCLi86bpNnblRHeFBCIQFETPBCIv5mapdlI0IiTisHL3JyMDBjQiojIDJCLiUmcvNEIv5mapdlI0IiTisHL3JSV8cTQiojIDJCLi86bpNnblRHeFBCI4JXYoNEbhl6YuFmbpZEIv5mapdlI0IiTis7W0ICZyBlIsIyNzgDM9ADI4ETMwUjMwIjI0ICdyNkIsIicr9ybn9ybkdmbvVGaj9yd7dHLytmLvdmLvR6Zu3WZoNGLytmLvdmLr36ZslGaj9yd7dHLytmLvdmLr36ZslGajxicr9ybn9yYzVnL7d7dsI7au26ZuM6c5xicr9ybn9yZ9lnL7d7dsI7au26ZucWe9JiOiMXbEJCLikqnrzIltjbnsLiOiEmTDJCLiMzNzQYNJg';
    
    // enableProdMode();
    // console.log('WIJMO_LICENSEKEY=' + WIJMO_LICENSEKEY);
    // if(WIJMO_LICENSEKEY!=='local'){
    //   wjcCore.setLicenseKey(WIJMO_LICENSEKEY);
    // }
    wjcCore.setLicenseKey(WIJMO_LICENSEKEY);
  }
}
