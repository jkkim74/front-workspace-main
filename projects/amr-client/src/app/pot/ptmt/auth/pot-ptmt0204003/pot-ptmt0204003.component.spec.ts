import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0204003Component } from './pot-ptmt0204003.component';

describe('PotPtmt0204003Component', () => {
  let component: PotPtmt0204003Component;
  let fixture: ComponentFixture<PotPtmt0204003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotPtmt0204003Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotPtmt0204003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
