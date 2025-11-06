import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm014Component } from './smp-form014.component';

describe('SmpForm014Component', () => {
  let component: SmpForm014Component;
  let fixture: ComponentFixture<SmpForm014Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm014Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm014Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
