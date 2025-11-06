import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RtClri0103013s01Component } from './rt-clri-0103-013s01.component';

describe('RtClri0103013s01Component', () => {
  let component: RtClri0103013s01Component;
  let fixture: ComponentFixture<RtClri0103013s01Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RtClri0103013s01Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtClri0103013s01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
