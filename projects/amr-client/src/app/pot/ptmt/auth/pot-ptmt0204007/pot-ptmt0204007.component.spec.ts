import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0204007Component } from './pot-ptmt0204007.component';

describe('PotPtmt0204007Component', () => {
  let component: PotPtmt0204007Component;
  let fixture: ComponentFixture<PotPtmt0204007Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotPtmt0204007Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotPtmt0204007Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
