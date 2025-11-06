import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0209001Component } from './pot-ptmt0209001.component';

describe('PotPtmt0209001Component', () => {
  let component: PotPtmt0209001Component;
  let fixture: ComponentFixture<PotPtmt0209001Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0209001Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0209001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
