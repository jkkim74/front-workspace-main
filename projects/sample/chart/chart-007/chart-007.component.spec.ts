import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart007Component } from './chart-007.component';

describe('Chart007Component', () => {
  let component: Chart007Component;
  let fixture: ComponentFixture<Chart007Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Chart007Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Chart007Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
