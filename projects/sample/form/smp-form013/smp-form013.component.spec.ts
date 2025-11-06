import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm013Component } from './smp-form013.component';

describe('SmpForm013Component', () => {
  let component: SmpForm013Component;
  let fixture: ComponentFixture<SmpForm013Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm013Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm013Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
