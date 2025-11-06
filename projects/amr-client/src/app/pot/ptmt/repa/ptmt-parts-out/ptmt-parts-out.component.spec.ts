import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsOutComponent } from './ptmt-parts-out.component';

describe('PtmtPartsOutComponent', () => {
  let component: PtmtPartsOutComponent;
  let fixture: ComponentFixture<PtmtPartsOutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsOutComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsOutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
