import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotLblPopupComponent } from './pot-lbl-popup.component';

describe('PotLblPopupComponent', () => {
  let component: PotLblPopupComponent;
  let fixture: ComponentFixture<PotLblPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotLblPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotLblPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
