import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpSchdl003Component } from './smp-schdl003.component';

describe('SmpSchdl003Component', () => {
  let component: SmpSchdl003Component;
  let fixture: ComponentFixture<SmpSchdl003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpSchdl003Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpSchdl003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
