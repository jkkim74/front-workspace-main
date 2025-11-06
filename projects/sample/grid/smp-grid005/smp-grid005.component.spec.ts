import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid005Component } from './smp-grid005.component';

describe('SmpGrid005Component', () => {
  let component: SmpGrid005Component;
  let fixture: ComponentFixture<SmpGrid005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid005Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
