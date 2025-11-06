import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsMgrToursComponent } from './ptmt-parts-mgr-tours.component';

describe('PtmtPartsMgrComponent', () => {
  let component: PtmtPartsMgrToursComponent;
  let fixture: ComponentFixture<PtmtPartsMgrToursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsMgrToursComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsMgrToursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
