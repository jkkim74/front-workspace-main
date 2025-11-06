import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotVrfcAllSetPopupComponent } from './pot-vrfc-all-set-popup.component';

describe('PotVrfcAllSetPopupComponent', () => {
  let component: PotVrfcAllSetPopupComponent;
  let fixture: ComponentFixture<PotVrfcAllSetPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotVrfcAllSetPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotVrfcAllSetPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
