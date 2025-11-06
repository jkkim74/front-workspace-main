import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComRolePopupComponent } from './com-role-popup.component';

describe('ComRolePopupComponent', () => {
  let component: ComRolePopupComponent;
  let fixture: ComponentFixture<ComRolePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComRolePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComRolePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
