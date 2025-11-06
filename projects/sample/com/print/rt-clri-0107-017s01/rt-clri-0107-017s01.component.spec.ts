import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RtClri0107017s01Component } from './rt-clri-0107-017s01.component';

describe('RtClri0107017s01Component', () => {
  let component: RtClri0107017s01Component;
  let fixture: ComponentFixture<RtClri0107017s01Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RtClri0107017s01Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtClri0107017s01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
