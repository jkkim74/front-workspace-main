import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0105004Component } from './pot-mypt0105004.component';

describe('PotMypt0105004Component', () => {
  let component: PotMypt0105004Component;
  let fixture: ComponentFixture<PotMypt0105004Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMypt0105004Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMypt0105004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
