import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmPageHeaderComponent } from './cmm-page-header.component';
import { ToastrModule } from 'ngx-toastr';
import { TranslateModule } from '@ngx-translate/core';
import { HttpClientModule } from '@angular/common/http';
import { ModalModule } from 'ngx-bootstrap/modal';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('CmmPageHeaderComponent', () => {
  let component: CmmPageHeaderComponent;
  let fixture: ComponentFixture<CmmPageHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        ToastrModule.forRoot(),
        ModalModule.forRoot(),
        TranslateModule.forRoot()
      ],
      declarations: [ CmmPageHeaderComponent ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmPageHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
