import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid015Component } from './smp-grid015.component';

describe('SmpGrid015Component', () => {
  let component: SmpGrid015Component;
  let fixture: ComponentFixture<SmpGrid015Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid015Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid015Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
