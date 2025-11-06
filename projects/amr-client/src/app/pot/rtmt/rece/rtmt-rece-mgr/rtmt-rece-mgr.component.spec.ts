import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtReceMgrComponent } from './rtmt-rece-mgr.component';

describe('RtmtReceMgrComponent', () => {
  let component: RtmtReceMgrComponent;
  let fixture: ComponentFixture<RtmtReceMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtReceMgrComponent]
    });
    fixture = TestBed.createComponent(RtmtReceMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
