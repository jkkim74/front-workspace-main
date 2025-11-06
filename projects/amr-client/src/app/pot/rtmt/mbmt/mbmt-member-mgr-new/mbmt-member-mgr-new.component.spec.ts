import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MbmtMemberMgrNewComponent } from './mbmt-member-mgr-new.component';

describe('MbmtMemberMgrDComponent', () => {
  let component: MbmtMemberMgrNewComponent;
  let fixture: ComponentFixture<MbmtMemberMgrNewComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MbmtMemberMgrNewComponent]
    });
    fixture = TestBed.createComponent(MbmtMemberMgrNewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
