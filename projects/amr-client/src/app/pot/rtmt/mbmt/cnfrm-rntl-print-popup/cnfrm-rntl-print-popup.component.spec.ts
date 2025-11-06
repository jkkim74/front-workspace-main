import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { cnfrmRntlPrintPopupComponent } from './cnfrm-rntl-print-popup.component';

describe('cnfrmRntlPrintPopupComponent', () => {
  let component: cnfrmRntlPrintPopupComponent;
  let fixture: ComponentFixture<cnfrmRntlPrintPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ cnfrmRntlPrintPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(cnfrmRntlPrintPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
