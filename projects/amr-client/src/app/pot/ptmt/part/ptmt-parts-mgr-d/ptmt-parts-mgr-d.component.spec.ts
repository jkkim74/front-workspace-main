import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsMgrDComponent } from './ptmt-parts-mgr-d.component';

describe('PtmtPartsMgrDComponent', () => {
  let component: PtmtPartsMgrDComponent;
  let fixture: ComponentFixture<PtmtPartsMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsMgrDComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
