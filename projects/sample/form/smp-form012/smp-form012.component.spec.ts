import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm012Component } from './smp-form012.component';

describe('SmpForm012Component', () => {
  let component: SmpForm012Component;
  let fixture: ComponentFixture<SmpForm012Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm012Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm012Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
