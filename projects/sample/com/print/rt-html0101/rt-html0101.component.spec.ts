import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtHtml0101Component } from './rt-html0101.component';

describe('RtHtml0101Component', () => {
  let component: RtHtml0101Component;
  let fixture: ComponentFixture<RtHtml0101Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RtHtml0101Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RtHtml0101Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
