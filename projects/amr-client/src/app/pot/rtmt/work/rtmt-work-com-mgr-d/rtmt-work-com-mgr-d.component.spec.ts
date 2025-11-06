import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtWorkComMgrDComponent } from './rtmt-work-com-mgr-d.component';

describe('RtmtWorkComMgrDComponent', () => {
  let component: RtmtWorkComMgrDComponent;
  let fixture: ComponentFixture<RtmtWorkComMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtWorkComMgrDComponent]
    });
    fixture = TestBed.createComponent(RtmtWorkComMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
