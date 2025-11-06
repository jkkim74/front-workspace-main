import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm009Component } from './smp-form009.component';

describe('SmpForm009Component', () => {
  let component: SmpForm009Component;
  let fixture: ComponentFixture<SmpForm009Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm009Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm009Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
