import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RtClre0101001s01Component } from './rt-clre-0101-001s01.component';

describe('RtClre0101001s01Component', () => {
  let component: RtClre0101001s01Component;
  let fixture: ComponentFixture<RtClre0101001s01Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RtClre0101001s01Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RtClre0101001s01Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
