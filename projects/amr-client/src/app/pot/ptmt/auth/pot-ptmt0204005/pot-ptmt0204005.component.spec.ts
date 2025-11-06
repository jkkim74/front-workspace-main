import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0204005Component } from './pot-ptmt0204005.component';

describe('PotPtmt0204005Component', () => {
  let component: PotPtmt0204005Component;
  let fixture: ComponentFixture<PotPtmt0204005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotPtmt0204005Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotPtmt0204005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
