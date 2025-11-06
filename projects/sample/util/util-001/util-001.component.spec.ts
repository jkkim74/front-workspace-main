import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Util001Component } from './util-001.component';

describe('Util001Component', () => {
  let component: Util001Component;
  let fixture: ComponentFixture<Util001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Util001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Util001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
