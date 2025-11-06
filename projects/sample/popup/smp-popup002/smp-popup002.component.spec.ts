import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpPopup002Component } from './smp-popup002.component';

describe('SmpPopup002Component', () => {
  let component: SmpPopup002Component;
  let fixture: ComponentFixture<SmpPopup002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpPopup002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpPopup002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
