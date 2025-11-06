import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotSymt0304003Component } from './pot-symt0304003.component';

describe('PotSymt0304003Component', () => {
  let component: PotSymt0304003Component;
  let fixture: ComponentFixture<PotSymt0304003Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotSymt0304003Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotSymt0304003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
