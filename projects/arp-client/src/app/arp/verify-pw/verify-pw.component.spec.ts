import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerifyPwComponent } from './verify-pw.component';

describe('VerifyPwComponent', () => {
  let component: VerifyPwComponent;
  let fixture: ComponentFixture<VerifyPwComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VerifyPwComponent]
    });
    fixture = TestBed.createComponent(VerifyPwComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
