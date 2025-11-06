import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberModComponent } from './member-mod.component';

describe('MemberModComponent', () => {
  let component: MemberModComponent;
  let fixture: ComponentFixture<MemberModComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MemberModComponent]
    });
    fixture = TestBed.createComponent(MemberModComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
