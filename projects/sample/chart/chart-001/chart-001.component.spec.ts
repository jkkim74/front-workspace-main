import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Chart001Component } from './chart-001.component';

describe('Chart001Component', () => {
  let component: Chart001Component;
  let fixture: ComponentFixture<Chart001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Chart001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Chart001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
