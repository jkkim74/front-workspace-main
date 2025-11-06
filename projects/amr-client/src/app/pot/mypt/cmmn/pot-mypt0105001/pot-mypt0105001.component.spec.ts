import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0105001Component } from './pot-mypt0105001.component';

describe('PotMypt0105001Component', () => {
  let component: PotMypt0105001Component;
  let fixture: ComponentFixture<PotMypt0105001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMypt0105001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMypt0105001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
