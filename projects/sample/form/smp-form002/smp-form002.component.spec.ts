import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm002Component } from './smp-form002.component';

describe('SmpForm002Component', () => {
  let component: SmpForm002Component;
  let fixture: ComponentFixture<SmpForm002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
