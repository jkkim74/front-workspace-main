import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpSchdl001Component } from './smp-schdl001.component';

describe('SmpSchdl001Component', () => {
  let component: SmpSchdl001Component;
  let fixture: ComponentFixture<SmpSchdl001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpSchdl001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpSchdl001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
