import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid001Component } from './smp-grid001.component';

describe('SmpGrid001Component', () => {
  let component: SmpGrid001Component;
  let fixture: ComponentFixture<SmpGrid001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
