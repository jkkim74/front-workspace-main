import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid011Component } from './smp-grid011.component';

describe('SmpGrid011Component', () => {
  let component: SmpGrid011Component;
  let fixture: ComponentFixture<SmpGrid011Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid011Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid011Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
