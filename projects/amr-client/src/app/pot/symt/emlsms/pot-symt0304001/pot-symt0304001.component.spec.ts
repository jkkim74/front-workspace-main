import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotSymt0304001Component } from './pot-symt0304001.component';

describe('PotSymt0304001Component', () => {
  let component: PotSymt0304001Component;
  let fixture: ComponentFixture<PotSymt0304001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotSymt0304001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotSymt0304001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
