import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid012Component } from './smp-grid012.component';

describe('SmpGrid012Component', () => {
  let component: SmpGrid012Component;
  let fixture: ComponentFixture<SmpGrid012Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid012Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid012Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
