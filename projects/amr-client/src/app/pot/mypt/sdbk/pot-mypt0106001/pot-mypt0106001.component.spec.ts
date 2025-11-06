import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0106001Component } from './pot-mypt0106001.component';

describe('PotMypt0106001Component', () => {
  let component: PotMypt0106001Component;
  let fixture: ComponentFixture<PotMypt0106001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMypt0106001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMypt0106001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
