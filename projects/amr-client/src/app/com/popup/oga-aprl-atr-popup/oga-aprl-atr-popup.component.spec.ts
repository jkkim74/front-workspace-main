import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgaAprlAtrPopupComponent } from './oga-aprl-atr-popup.component';

describe('OgaAprlAtrPopupComponent', () => {
  let component: OgaAprlAtrPopupComponent;
  let fixture: ComponentFixture<OgaAprlAtrPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgaAprlAtrPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgaAprlAtrPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
