import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart005Component } from './chart-005.component';

describe('Chart005Component', () => {
  let component: Chart005Component;
  let fixture: ComponentFixture<Chart005Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Chart005Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Chart005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
