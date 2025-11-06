import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart002Component } from './chart-002.component';

describe('Chart002Component', () => {
  let component: Chart002Component;
  let fixture: ComponentFixture<Chart002Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Chart002Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Chart002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
