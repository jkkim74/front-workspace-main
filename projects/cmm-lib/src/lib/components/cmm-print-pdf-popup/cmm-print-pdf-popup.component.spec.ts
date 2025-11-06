import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmPrintPdfPopupComponent } from './cmm-print-pdf-popup.component';

describe('CmmPrintPdfPopupComponent', () => {
  let component: CmmPrintPdfPopupComponent;
  let fixture: ComponentFixture<CmmPrintPdfPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmPrintPdfPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmPrintPdfPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
