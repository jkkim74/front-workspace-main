import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrmtReprPayPopupComponent } from './ptmt-repr-pay-popup.component';

describe('PrmtReprPayPopupComponent', () => {
  let component: PrmtReprPayPopupComponent;
  let fixture: ComponentFixture<PrmtReprPayPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PrmtReprPayPopupComponent]
    });
    fixture = TestBed.createComponent(PrmtReprPayPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
