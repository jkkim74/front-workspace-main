import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0204006Component } from './pot-ptmt0204006.component';

describe('PotPtmt0204006Component', () => {
  let component: PotPtmt0204006Component;
  let fixture: ComponentFixture<PotPtmt0204006Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotPtmt0204006Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotPtmt0204006Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
