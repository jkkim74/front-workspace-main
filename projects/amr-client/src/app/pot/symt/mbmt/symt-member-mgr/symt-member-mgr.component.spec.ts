import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymtMemberMgrComponent } from './symt-member-mgr.component';

describe('SymtMemberMgrComponent', () => {
  let component: SymtMemberMgrComponent;
  let fixture: ComponentFixture<SymtMemberMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SymtMemberMgrComponent]
    });
    fixture = TestBed.createComponent(SymtMemberMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
