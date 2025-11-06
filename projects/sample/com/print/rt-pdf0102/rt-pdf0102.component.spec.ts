import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtPdf0102Component } from './rt-pdf0102.component';

describe('RtPdf0102Component', () => {
  let component: RtPdf0102Component;
  let fixture: ComponentFixture<RtPdf0102Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RtPdf0102Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RtPdf0102Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
