import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceMgrDComponent } from './rtmt-rece-mgr-d.component';

describe('RtmtReceMgrDComponent', () => {
  let component: RtmtReceMgrDComponent;
  let fixture: ComponentFixture<RtmtReceMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceMgrDComponent]
    });
    fixture = TestBed.createComponent(RtmtReceMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
