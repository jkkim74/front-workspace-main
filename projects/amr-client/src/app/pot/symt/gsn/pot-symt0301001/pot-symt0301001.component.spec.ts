import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotSymt0301001Component } from './pot-symt0301001.component';

describe('PotSymt0301001Component', () => {
  let component: PotSymt0301001Component;
  let fixture: ComponentFixture<PotSymt0301001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotSymt0301001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotSymt0301001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
