import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm001Component } from './smp-form001.component';

describe('SmpForm001Component', () => {
  let component: SmpForm001Component;
  let fixture: ComponentFixture<SmpForm001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
