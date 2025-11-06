import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Util005Component } from './util-005.component';

describe('Util005Component', () => {
  let component: Util005Component;
  let fixture: ComponentFixture<Util005Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Util005Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Util005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
