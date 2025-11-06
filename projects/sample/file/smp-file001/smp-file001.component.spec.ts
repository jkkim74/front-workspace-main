import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpFile001Component } from './smp-file001.component';

describe('SmpFile001Component', () => {
  let component: SmpFile001Component;
  let fixture: ComponentFixture<SmpFile001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpFile001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpFile001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
