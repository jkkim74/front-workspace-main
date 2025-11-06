import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceComMgrComponent } from './rtmt-rece-com-mgr.component';

describe('RtmtReceComMgrComponent', () => {
  let component: RtmtReceComMgrComponent;
  let fixture: ComponentFixture<RtmtReceComMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceComMgrComponent]
    });
    fixture = TestBed.createComponent(RtmtReceComMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
