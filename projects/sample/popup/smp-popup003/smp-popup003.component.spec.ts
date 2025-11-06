import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpPopup003Component } from './smp-popup003.component';

describe('SmpPopup003Component', () => {
  let component: SmpPopup003Component;
  let fixture: ComponentFixture<SmpPopup003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpPopup003Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpPopup003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
