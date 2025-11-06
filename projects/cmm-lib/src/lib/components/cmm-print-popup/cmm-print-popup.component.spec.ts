import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmPrintPopupComponent } from './cmm-print-popup.component';

describe('CmmPrintPopupComponent', () => {
  let component: CmmPrintPopupComponent;
  let fixture: ComponentFixture<CmmPrintPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmPrintPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmPrintPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
