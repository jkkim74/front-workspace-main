import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtWorkMgrDComponent } from './rtmt-work-mgr-d.component';

describe('RtmtReceMgrDComponent', () => {
  let component: RtmtWorkMgrDComponent;
  let fixture: ComponentFixture<RtmtWorkMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkMgrDComponent]
    });
    fixture = TestBed.createComponent(RtmtWorkMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
