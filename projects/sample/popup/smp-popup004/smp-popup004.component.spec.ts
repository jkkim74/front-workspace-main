import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpPopup004Component } from './smp-popup004.component';

describe('SmpPopup004Component', () => {
  let component: SmpPopup004Component;
  let fixture: ComponentFixture<SmpPopup004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpPopup004Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpPopup004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
