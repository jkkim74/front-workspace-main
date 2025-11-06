import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpFile003Component } from './smp-file003.component';

describe('SmpFile003Component', () => {
  let component: SmpFile003Component;
  let fixture: ComponentFixture<SmpFile003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpFile003Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpFile003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
