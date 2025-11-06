import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm003Component } from './smp-form003.component';

describe('SmpForm003Component', () => {
  let component: SmpForm003Component;
  let fixture: ComponentFixture<SmpForm003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm003Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
