import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpTab004Component } from './smp-tab004.component';

describe('SmpTab004Component', () => {
  let component: SmpTab004Component;
  let fixture: ComponentFixture<SmpTab004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpTab004Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpTab004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
