import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0101001Component } from './pot-mypt0101001.component';

describe('PotMypt0101001Component', () => {
  let component: PotMypt0101001Component;
  let fixture: ComponentFixture<PotMypt0101001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotMypt0101001Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotMypt0101001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
