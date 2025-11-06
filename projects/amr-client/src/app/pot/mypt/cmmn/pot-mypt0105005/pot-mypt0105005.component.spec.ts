import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0105005Component } from './pot-mypt0105005.component';

describe('PotMypt0105005Component', () => {
  let component: PotMypt0105005Component;
  let fixture: ComponentFixture<PotMypt0105005Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMypt0105005Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMypt0105005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
