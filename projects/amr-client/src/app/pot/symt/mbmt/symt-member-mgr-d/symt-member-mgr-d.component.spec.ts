import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymtMemberMgrDComponent } from './symt-member-mgr-d.component';

describe('SymtMemberMgrDComponent', () => {
  let component: SymtMemberMgrDComponent;
  let fixture: ComponentFixture<SymtMemberMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SymtMemberMgrDComponent]
    });
    fixture = TestBed.createComponent(SymtMemberMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
