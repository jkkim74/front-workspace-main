import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm010Component } from './smp-form010.component';

describe('SmpForm010Component', () => {
  let component: SmpForm010Component;
  let fixture: ComponentFixture<SmpForm010Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm010Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm010Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
