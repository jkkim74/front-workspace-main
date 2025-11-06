import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmFindPasswordComponent } from './cmm-find-password.component';
import { ToastrModule } from 'ngx-toastr';
import { TranslateModule } from '@ngx-translate/core';
import { HttpClientModule } from '@angular/common/http';
import { ModalModule } from 'ngx-bootstrap/modal';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('CmmFindPasswordComponent', () => {
  let component: CmmFindPasswordComponent;
  let fixture: ComponentFixture<CmmFindPasswordComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        ToastrModule.forRoot(),
        ModalModule.forRoot(),
        TranslateModule.forRoot()
      ],
      declarations: [ CmmFindPasswordComponent ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmFindPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
