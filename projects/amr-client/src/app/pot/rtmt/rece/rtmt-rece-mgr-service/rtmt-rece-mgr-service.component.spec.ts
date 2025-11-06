import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceMgrServiceComponent } from './rtmt-rece-mgr-service.component';

describe('RtmtReceMgrServiceComponent', () => {
  let component: RtmtReceMgrServiceComponent;
  let fixture: ComponentFixture<RtmtReceMgrServiceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceMgrServiceComponent]
    });
    fixture = TestBed.createComponent(RtmtReceMgrServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
