import { NgModule, ErrorHandler, ModuleWithProviders } from '@angular/core';
import { CmmLibModule } from 'cmm-lib';

// Service
import { CmmErrorHandler } from './services/cmm-error-handler';
import { httpInterceptorProviders } from './services/http-interceptor/index';
import { AuthService } from './services/http-interceptor/service/auth.service';
import { HttpErrorHandler } from './services/http-interceptor/service/http-error-handler.service';
import { MessageService } from './services/http-interceptor/service/message.service';
import { RequestCache, RequestCacheWithMap } from './services/http-interceptor/service/request-cache.service';

import { BlankPageComponent } from './layout/blank-page/blank-page.component';
import { TopAreaComponent } from './layout/top-area/top-area.component';
import { BottomAreaComponent } from './layout/bottom-area/bottom-area.component';
import { LeftAreaComponent } from './layout/left-area/left-area.component';
import { ControlSidebarComponent } from './layout/control-sidebar/control-sidebar.component';
import { CmmChangeLanguageComponent } from './layout/cmm-change-language/cmm-change-language.component';
import { CmmFindPasswordComponent } from './layout/cmm-find-password/cmm-find-password.component';
import { CmmNavbarComponent } from './layout/cmm-navbar/cmm-navbar.component';
import { CmmTopMenuComponent } from './layout/cmm-top-menu/cmm-top-menu.component';
import { CmmLoginComponent } from './layout/cmm-login/cmm-login.component';
import { CmmCertloginComponent } from './layout/cmm-certlogin/cmm-certlogin.component';
import { CmmPageHeaderComponent } from './layout/cmm-page-header/cmm-page-header.component';

@NgModule({
  imports: [
    CmmLibModule
  ],
  declarations: [
    BlankPageComponent,
    TopAreaComponent,
    BottomAreaComponent,
    LeftAreaComponent,
    ControlSidebarComponent,
    CmmChangeLanguageComponent,
    CmmLoginComponent,
    CmmFindPasswordComponent,
    CmmNavbarComponent,
    CmmTopMenuComponent,
    CmmCertloginComponent,
    CmmPageHeaderComponent
  ],
  exports: [
    BlankPageComponent,
    TopAreaComponent,
    BottomAreaComponent,
    LeftAreaComponent,
    ControlSidebarComponent,
    CmmLoginComponent,
    CmmPageHeaderComponent
  ],
  providers: [
    AuthService,
    HttpErrorHandler,
    MessageService,
    { provide: RequestCache, useClass: RequestCacheWithMap },
    httpInterceptorProviders
  ]
})
export class CmmModule{ 
  public static forRoot(): ModuleWithProviders<any> {
    return {
      ngModule: CmmModule,
      providers : [
        { provide: ErrorHandler, useClass: CmmErrorHandler }
      ],
    };
  }
}
