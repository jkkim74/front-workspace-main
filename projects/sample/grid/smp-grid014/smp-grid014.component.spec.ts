import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid014Component } from './smp-grid014.component';

describe('SmpGrid014Component', () => {
  let component: SmpGrid014Component;
  let fixture: ComponentFixture<SmpGrid014Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid014Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid014Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
