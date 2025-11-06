import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid013Component } from './smp-grid013.component';

describe('SmpGrid013Component', () => {
  let component: SmpGrid013Component;
  let fixture: ComponentFixture<SmpGrid013Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid013Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid013Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
