import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpPrint002Component } from './smp-print002.component';

describe('SmpPrint002Component', () => {
  let component: SmpPrint002Component;
  let fixture: ComponentFixture<SmpPrint002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpPrint002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpPrint002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
