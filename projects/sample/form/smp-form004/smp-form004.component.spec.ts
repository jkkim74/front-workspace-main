import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm004Component } from './smp-form004.component';

describe('SmpForm004Component', () => {
  let component: SmpForm004Component;
  let fixture: ComponentFixture<SmpForm004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm004Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
