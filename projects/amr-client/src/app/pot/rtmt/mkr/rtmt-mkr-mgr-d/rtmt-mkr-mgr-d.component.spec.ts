import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtMkrMgrDComponent } from './rtmt-mkr-mgr-d.component';

describe('RtmtMkrMgrDComponent', () => {
  let component: RtmtMkrMgrDComponent;
  let fixture: ComponentFixture<RtmtMkrMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtMkrMgrDComponent]
    });
    fixture = TestBed.createComponent(RtmtMkrMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
