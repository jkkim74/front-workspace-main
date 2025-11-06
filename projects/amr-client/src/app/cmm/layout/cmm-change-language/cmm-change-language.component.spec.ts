import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmChangeLanguageComponent } from './cmm-change-language.component';
import { TranslateModule } from '@ngx-translate/core';
import { HttpClientModule } from '@angular/common/http';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { CmmCodeService, CmmShareService } from 'cmm-lib';
import { CmmLoginService } from '../../services/cmm-login.service';
import { MenuListService } from '../../services/menu-list.service';
import { ComMyMenuService } from '../../../com/services/com-my-menu.service';

describe('CmmChangeLanguageComponent', () => {
  let component: CmmChangeLanguageComponent;
  let fixture: ComponentFixture<CmmChangeLanguageComponent>;
  let response: any = {};

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        TranslateModule.forRoot()
      ],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [ CmmChangeLanguageComponent ],
      providers: [
        CmmCodeService, CmmShareService, CmmLoginService, MenuListService, ComMyMenuService
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmChangeLanguageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  /*it('click_changeLocale', async() => {
    const cmmLoginService = TestBed.inject(CmmLoginService);
    spyOn(cmmLoginService, 'changeLogin').and.returnValue(of(response));
    
    component.click_changeLocale('ko-KR');
    setTimeout(()=>{
      // done();
    }, 1000);
    
  });*/
});
