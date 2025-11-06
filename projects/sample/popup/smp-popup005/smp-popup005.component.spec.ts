import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpPopup005Component } from './smp-popup005.component';

describe('SmpPopup005Component', () => {
  let component: SmpPopup005Component;
  let fixture: ComponentFixture<SmpPopup005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpPopup005Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpPopup005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
