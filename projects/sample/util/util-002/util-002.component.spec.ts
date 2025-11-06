import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Util002Component } from './util-002.component';

describe('Util002Component', () => {
  let component: Util002Component;
  let fixture: ComponentFixture<Util002Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Util002Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Util002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
