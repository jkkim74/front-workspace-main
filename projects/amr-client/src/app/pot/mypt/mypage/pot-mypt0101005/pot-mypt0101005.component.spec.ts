import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0101005Component } from './pot-mypt0101005.component';

describe('PotMypt0101005Component', () => {
  let component: PotMypt0101005Component;
  let fixture: ComponentFixture<PotMypt0101005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotMypt0101005Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotMypt0101005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
