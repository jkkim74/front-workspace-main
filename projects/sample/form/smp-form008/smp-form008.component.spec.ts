import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm008Component } from './smp-form008.component';

describe('SmpForm008Component', () => {
  let component: SmpForm008Component;
  let fixture: ComponentFixture<SmpForm008Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm008Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm008Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
