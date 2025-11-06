import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0207001Component } from './pot-ptmt0207001.component';

describe('PotPtmt0207001Component', () => {
  let component: PotPtmt0207001Component;
  let fixture: ComponentFixture<PotPtmt0207001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0207001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0207001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
