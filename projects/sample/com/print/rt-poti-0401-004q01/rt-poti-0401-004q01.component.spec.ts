import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RtPoti0401004q01Component } from './rt-poti-0401-004q01.component';

describe('RtPoti0401004q01Component', () => {
  let component: RtPoti0401004q01Component;
  let fixture: ComponentFixture<RtPoti0401004q01Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RtPoti0401004q01Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtPoti0401004q01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
