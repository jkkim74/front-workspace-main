import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0101002Component } from './pot-mypt0101002.component';

describe('PotMypt0101002Component', () => {
  let component: PotMypt0101002Component;
  let fixture: ComponentFixture<PotMypt0101002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotMypt0101002Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotMypt0101002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
