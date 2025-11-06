import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpSchdl002Component } from './smp-schdl002.component';

describe('SmpSchdl002Component', () => {
  let component: SmpSchdl002Component;
  let fixture: ComponentFixture<SmpSchdl002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpSchdl002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpSchdl002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
