import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtWorkComMgrComponent } from './rtmt-work-com-mgr.component';

describe('RtmtWorkComMgrComponent', () => {
  let component: RtmtWorkComMgrComponent;
  let fixture: ComponentFixture<RtmtWorkComMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkComMgrComponent]
    });
    fixture = TestBed.createComponent(RtmtWorkComMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
