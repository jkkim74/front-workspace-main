import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberMchnListComponent } from './member-mchn-list.component';

describe('MemberMchnListComponent', () => {
  let component: MemberMchnListComponent;
  let fixture: ComponentFixture<MemberMchnListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MemberMchnListComponent]
    });
    fixture = TestBed.createComponent(MemberMchnListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
