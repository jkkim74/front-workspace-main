import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpFile004Component } from './smp-file004.component';

describe('SmpFile004Component', () => {
  let component: SmpFile004Component;
  let fixture: ComponentFixture<SmpFile004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpFile004Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpFile004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
