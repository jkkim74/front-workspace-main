import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0101004Component } from './pot-mypt0101004.component';

describe('PotMypt0101004Component', () => {
  let component: PotMypt0101004Component;
  let fixture: ComponentFixture<PotMypt0101004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotMypt0101004Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotMypt0101004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
