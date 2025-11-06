import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0204001Component } from './pot-ptmt0204001.component';

describe('PotPtmt0204001Component', () => {
  let component: PotPtmt0204001Component;
  let fixture: ComponentFixture<PotPtmt0204001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotPtmt0204001Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotPtmt0204001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
