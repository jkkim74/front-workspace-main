import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgaAprvRqstPopupComponent } from './oga-aprv-rqst-popup.component';

describe('OgaAprvRqstPopupComponent', () => {
  let component: OgaAprvRqstPopupComponent;
  let fixture: ComponentFixture<OgaAprvRqstPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgaAprvRqstPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgaAprvRqstPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
