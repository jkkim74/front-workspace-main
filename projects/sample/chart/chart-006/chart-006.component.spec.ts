import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart006Component } from './chart-006.component';

describe('Chart006Component', () => {
  let component: Chart006Component;
  let fixture: ComponentFixture<Chart006Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Chart006Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Chart006Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
