import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbmtMemberMgrDComponent } from './mbmt-member-mgr-d.component';

describe('MbmtMemberMgrDComponent', () => {
  let component: MbmtMemberMgrDComponent;
  let fixture: ComponentFixture<MbmtMemberMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MbmtMemberMgrDComponent]
    });
    fixture = TestBed.createComponent(MbmtMemberMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
