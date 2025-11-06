import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberEduListComponent } from './member-edu-list.component';

describe('MemberEduListComponent', () => {
  let component: MemberEduListComponent;
  let fixture: ComponentFixture<MemberEduListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MemberEduListComponent]
    });
    fixture = TestBed.createComponent(MemberEduListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
