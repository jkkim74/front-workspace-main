import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpPopup001Component } from './smp-popup001.component';

describe('SmpPopup001Component', () => {
  let component: SmpPopup001Component;
  let fixture: ComponentFixture<SmpPopup001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpPopup001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpPopup001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
