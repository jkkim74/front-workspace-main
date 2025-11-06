import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtNtcMgrDComponent } from './rtmt-ntc-mgr-d.component';

describe('RtmtNtcMgrDComponent', () => {
  let component: RtmtNtcMgrDComponent;
  let fixture: ComponentFixture<RtmtNtcMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtNtcMgrDComponent]
    });
    fixture = TestBed.createComponent(RtmtNtcMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
