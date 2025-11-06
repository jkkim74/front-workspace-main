import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0209002Component } from './pot-ptmt0209002.component';

describe('PotPtmt0209002Component', () => {
  let component: PotPtmt0209002Component;
  let fixture: ComponentFixture<PotPtmt0209002Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0209002Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0209002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
