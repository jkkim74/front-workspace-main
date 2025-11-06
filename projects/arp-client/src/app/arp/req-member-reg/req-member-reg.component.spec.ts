import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReqMemberRegComponent } from './req-member-reg.component';

describe('ReqMemberRegComponent', () => {
  let component: ReqMemberRegComponent;
  let fixture: ComponentFixture<ReqMemberRegComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReqMemberRegComponent]
    });
    fixture = TestBed.createComponent(ReqMemberRegComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
