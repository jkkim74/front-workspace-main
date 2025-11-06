import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceMonthlyStatusComponent } from './rtmt-rece-monthly-status.component';

describe('RtmtReceMonthlyStatusComponent', () => {
  let component: RtmtReceMonthlyStatusComponent;
  let fixture: ComponentFixture<RtmtReceMonthlyStatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceMonthlyStatusComponent]
    });
    fixture = TestBed.createComponent(RtmtReceMonthlyStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
