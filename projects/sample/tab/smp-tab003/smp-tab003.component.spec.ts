import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpTab003Component } from './smp-tab003.component';

describe('SmpTab003Component', () => {
  let component: SmpTab003Component;
  let fixture: ComponentFixture<SmpTab003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpTab003Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpTab003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
