import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0209003Component } from './pot-ptmt0209003.component';

describe('PotPtmt0209003Component', () => {
  let component: PotPtmt0209003Component;
  let fixture: ComponentFixture<PotPtmt0209003Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0209003Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0209003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
