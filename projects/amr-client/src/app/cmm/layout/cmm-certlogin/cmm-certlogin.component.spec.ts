import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmCertloginComponent } from './cmm-certlogin.component';
import { HttpClientModule } from '@angular/common/http';
import { ToastrModule } from 'ngx-toastr';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';
import { TranslateModule } from '@ngx-translate/core';

describe('CmmCertloginComponent', () => {
  let component: CmmCertloginComponent;
  let fixture: ComponentFixture<CmmCertloginComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        ToastrModule.forRoot(),
        ModalModule.forRoot(),
        TranslateModule.forRoot()
      ],
      declarations: [ CmmCertloginComponent ],
      providers: [ BsModalRef ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmCertloginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
