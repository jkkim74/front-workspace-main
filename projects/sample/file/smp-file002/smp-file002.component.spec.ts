import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpFile002Component } from './smp-file002.component';

describe('SmpFile002Component', () => {
  let component: SmpFile002Component;
  let fixture: ComponentFixture<SmpFile002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpFile002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpFile002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
