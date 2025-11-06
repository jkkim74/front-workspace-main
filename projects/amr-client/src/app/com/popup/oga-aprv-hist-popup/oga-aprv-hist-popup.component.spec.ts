import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgaAprvHistPopupComponent } from './oga-aprv-hist-popup.component';

describe('OgaAprvHistPopupComponent', () => {
  let component: OgaAprvHistPopupComponent;
  let fixture: ComponentFixture<OgaAprvHistPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgaAprvHistPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgaAprvHistPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
