import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsStateToursComponent } from './ptmt-parts-state-tours.component';

describe('PtmtPartsStateComponent', () => {
  let component: PtmtPartsStateToursComponent;
  let fixture: ComponentFixture<PtmtPartsStateToursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsStateToursComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsStateToursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
