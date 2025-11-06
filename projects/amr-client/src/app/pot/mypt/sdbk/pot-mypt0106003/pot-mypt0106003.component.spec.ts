import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0106003Component } from './pot-mypt0106003.component';

describe('PotMypt0106003Component', () => {
  let component: PotMypt0106003Component;
  let fixture: ComponentFixture<PotMypt0106003Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PotMypt0106003Component]
    });
    fixture = TestBed.createComponent(PotMypt0106003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
