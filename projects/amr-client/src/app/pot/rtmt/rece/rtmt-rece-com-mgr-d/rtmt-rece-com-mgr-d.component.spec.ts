import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceComMgrDComponent } from './rtmt-rece-com-mgr-d.component';

describe('RtmtReceComMgrDComponent', () => {
  let component: RtmtReceComMgrDComponent;
  let fixture: ComponentFixture<RtmtReceComMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceComMgrDComponent]
    });
    fixture = TestBed.createComponent(RtmtReceComMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
