import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsInoToursDComponent } from './ptmt-parts-ino-tours-d.component';

describe('PtmtPartsInoDComponent', () => {
  let component: PtmtPartsInoToursDComponent;
  let fixture: ComponentFixture<PtmtPartsInoToursDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsInoToursDComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsInoToursDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
