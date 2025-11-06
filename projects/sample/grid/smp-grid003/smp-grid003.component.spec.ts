import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid003Component } from './smp-grid003.component';

describe('SmpGrid003Component', () => {
  let component: SmpGrid003Component;
  let fixture: ComponentFixture<SmpGrid003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid003Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
