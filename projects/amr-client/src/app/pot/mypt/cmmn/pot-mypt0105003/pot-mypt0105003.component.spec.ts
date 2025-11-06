import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0105003Component } from './pot-mypt0105003.component';

describe('PotMypt0105003Component', () => {
  let component: PotMypt0105003Component;
  let fixture: ComponentFixture<PotMypt0105003Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMypt0105003Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMypt0105003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
