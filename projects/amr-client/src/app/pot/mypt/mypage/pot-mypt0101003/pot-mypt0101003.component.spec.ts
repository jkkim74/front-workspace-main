import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0101003Component } from './pot-mypt0101003.component';

describe('PotMypt0101003Component', () => {
  let component: PotMypt0101003Component;
  let fixture: ComponentFixture<PotMypt0101003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotMypt0101003Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotMypt0101003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
