import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart004Component } from './chart-004.component';

describe('Chart004Component', () => {
  let component: Chart004Component;
  let fixture: ComponentFixture<Chart004Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Chart004Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Chart004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
