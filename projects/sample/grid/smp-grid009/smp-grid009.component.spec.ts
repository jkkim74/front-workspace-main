import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid009Component } from './smp-grid009.component';

describe('SmpGrid009Component', () => {
  let component: SmpGrid009Component;
  let fixture: ComponentFixture<SmpGrid009Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid009Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid009Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
