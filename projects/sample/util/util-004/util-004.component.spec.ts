import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Util004Component } from './util-004.component';

describe('Util004Component', () => {
  let component: Util004Component;
  let fixture: ComponentFixture<Util004Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Util004Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Util004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
