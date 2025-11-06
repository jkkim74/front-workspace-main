import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbmtMemberMgrComponent } from './mbmt-member-mgr.component';

describe('MbmtMemberMgrComponent', () => {
  let component: MbmtMemberMgrComponent;
  let fixture: ComponentFixture<MbmtMemberMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MbmtMemberMgrComponent]
    });
    fixture = TestBed.createComponent(MbmtMemberMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
