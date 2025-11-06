import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart003Component } from './chart-003.component';

describe('Chart003Component', () => {
  let component: Chart003Component;
  let fixture: ComponentFixture<Chart003Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Chart003Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Chart003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
