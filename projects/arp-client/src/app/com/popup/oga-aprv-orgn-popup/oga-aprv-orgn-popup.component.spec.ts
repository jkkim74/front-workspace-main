import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgaAprvOrgnPopupComponent } from './oga-aprv-orgn-popup.component';

describe('OgaAprvOrgnPopupComponent', () => {
  let component: OgaAprvOrgnPopupComponent;
  let fixture: ComponentFixture<OgaAprvOrgnPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgaAprvOrgnPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgaAprvOrgnPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
