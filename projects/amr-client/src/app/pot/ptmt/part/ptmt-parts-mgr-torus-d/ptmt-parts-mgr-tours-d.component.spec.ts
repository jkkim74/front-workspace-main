import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsMgrToursDComponent } from './ptmt-parts-mgr-tours-d.component';

describe('PtmtPartsMgrDComponent', () => {
  let component: PtmtPartsMgrToursDComponent;
  let fixture: ComponentFixture<PtmtPartsMgrToursDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsMgrToursDComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsMgrToursDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
