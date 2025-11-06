import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Util003Component } from './util-003.component';

describe('Util003Component', () => {
  let component: Util003Component;
  let fixture: ComponentFixture<Util003Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Util003Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Util003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
