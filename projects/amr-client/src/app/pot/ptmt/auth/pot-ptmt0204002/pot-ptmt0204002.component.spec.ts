import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0204002Component } from './pot-ptmt0204002.component';

describe('PotPtmt0204002Component', () => {
  let component: PotPtmt0204002Component;
  let fixture: ComponentFixture<PotPtmt0204002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotPtmt0204002Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotPtmt0204002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
