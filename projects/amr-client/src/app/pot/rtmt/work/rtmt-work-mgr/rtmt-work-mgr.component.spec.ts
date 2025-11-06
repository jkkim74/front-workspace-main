import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtWorkMgrComponent } from './rtmt-work-mgr.component';

describe('RtmtWorkMgrComponent', () => {
  let component: RtmtWorkMgrComponent;
  let fixture: ComponentFixture<RtmtWorkMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkMgrComponent]
    });
    fixture = TestBed.createComponent(RtmtWorkMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
