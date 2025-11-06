import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpTab002Component } from './smp-tab002.component';

describe('SmpTab002Component', () => {
  let component: SmpTab002Component;
  let fixture: ComponentFixture<SmpTab002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpTab002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpTab002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
