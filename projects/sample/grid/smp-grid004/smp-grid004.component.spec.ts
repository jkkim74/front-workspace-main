import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid004Component } from './smp-grid004.component';

describe('SmpGrid004Component', () => {
  let component: SmpGrid004Component;
  let fixture: ComponentFixture<SmpGrid004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid004Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
