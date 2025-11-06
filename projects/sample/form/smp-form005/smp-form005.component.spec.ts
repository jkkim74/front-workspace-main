import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm005Component } from './smp-form005.component';

describe('SmpForm005Component', () => {
  let component: SmpForm005Component;
  let fixture: ComponentFixture<SmpForm005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm005Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
