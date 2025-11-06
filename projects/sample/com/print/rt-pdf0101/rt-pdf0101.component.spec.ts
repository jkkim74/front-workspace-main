import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtPdf0101Component } from './rt-pdf0101.component';

describe('RtPdf0101Component', () => {
  let component: RtPdf0101Component;
  let fixture: ComponentFixture<RtPdf0101Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RtPdf0101Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RtPdf0101Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
