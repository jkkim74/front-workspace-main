import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReqMemberModComponent } from './req-member-mod.component';

describe('ReqMemberModComponent', () => {
  let component: ReqMemberModComponent;
  let fixture: ComponentFixture<ReqMemberModComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReqMemberModComponent]
    });
    fixture = TestBed.createComponent(ReqMemberModComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
