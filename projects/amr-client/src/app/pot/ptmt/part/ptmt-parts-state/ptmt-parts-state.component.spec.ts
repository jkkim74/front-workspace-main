import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsStateComponent } from './ptmt-parts-state.component';

describe('PtmtPartsStateComponent', () => {
  let component: PtmtPartsStateComponent;
  let fixture: ComponentFixture<PtmtPartsStateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsStateComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
