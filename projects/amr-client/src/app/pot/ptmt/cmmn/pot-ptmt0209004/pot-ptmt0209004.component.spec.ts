import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0209004Component } from './pot-ptmt0209004.component';

describe('PotPtmt0209004Component', () => {
  let component: PotPtmt0209004Component;
  let fixture: ComponentFixture<PotPtmt0209004Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0209004Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0209004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
