import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0204004Component } from './pot-ptmt0204004.component';

describe('PotPtmt0204004Component', () => {
  let component: PotPtmt0204004Component;
  let fixture: ComponentFixture<PotPtmt0204004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotPtmt0204004Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotPtmt0204004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
