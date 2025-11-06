import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpPrint001Component } from './smp-print001.component';

describe('SmpPrint001Component', () => {
  let component: SmpPrint001Component;
  let fixture: ComponentFixture<SmpPrint001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpPrint001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpPrint001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
