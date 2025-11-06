import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm011Component } from './smp-form011.component';

describe('SmpForm011Component', () => {
  let component: SmpForm011Component;
  let fixture: ComponentFixture<SmpForm011Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm011Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm011Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
