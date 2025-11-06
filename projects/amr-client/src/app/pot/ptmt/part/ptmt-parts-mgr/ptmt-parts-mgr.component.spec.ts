import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtmtPartsMgrComponent } from './ptmt-parts-mgr.component';

describe('PtmtPartsMgrComponent', () => {
  let component: PtmtPartsMgrComponent;
  let fixture: ComponentFixture<PtmtPartsMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PtmtPartsMgrComponent]
    });
    fixture = TestBed.createComponent(PtmtPartsMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
