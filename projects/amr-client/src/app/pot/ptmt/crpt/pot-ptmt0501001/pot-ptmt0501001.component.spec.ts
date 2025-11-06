import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0501001Component } from './pot-ptmt0501001.component';

describe('PotPtmt0501001Component', () => {
  let component: PotPtmt0501001Component;
  let fixture: ComponentFixture<PotPtmt0501001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0501001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0501001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
