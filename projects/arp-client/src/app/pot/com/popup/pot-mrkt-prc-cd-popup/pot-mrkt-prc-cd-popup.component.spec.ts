import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMrktPrcCdPopupComponent } from './pot-mrkt-prc-cd-popup.component';

describe('PotMrktPrcCdPopupComponent', () => {
  let component: PotMrktPrcCdPopupComponent;
  let fixture: ComponentFixture<PotMrktPrcCdPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PotMrktPrcCdPopupComponent]
    });
    fixture = TestBed.createComponent(PotMrktPrcCdPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
