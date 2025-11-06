import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid010Component } from './smp-grid010.component';

describe('SmpGrid010Component', () => {
  let component: SmpGrid010Component;
  let fixture: ComponentFixture<SmpGrid010Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid010Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid010Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
