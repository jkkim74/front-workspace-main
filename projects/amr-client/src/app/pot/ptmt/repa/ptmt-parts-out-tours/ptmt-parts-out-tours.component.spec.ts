import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsOutToursComponent } from './ptmt-parts-out-tours.component';

describe('PtmtPartsOutComponent', () => {
  let component: PtmtPartsOutToursComponent;
  let fixture: ComponentFixture<PtmtPartsOutToursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsOutToursComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsOutToursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
