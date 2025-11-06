import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtNtcMgrComponent } from './rtmt-ntc-mgr.component';

describe('RtmtNtcMgrComponent', () => {
  let component: RtmtNtcMgrComponent;
  let fixture: ComponentFixture<RtmtNtcMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtNtcMgrComponent]
    });
    fixture = TestBed.createComponent(RtmtNtcMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
