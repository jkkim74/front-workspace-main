import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0210001Component } from './pot-ptmt0210001.component';

describe('PotPtmt0210001Component', () => {
  let component: PotPtmt0210001Component;
  let fixture: ComponentFixture<PotPtmt0210001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0210001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0210001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
