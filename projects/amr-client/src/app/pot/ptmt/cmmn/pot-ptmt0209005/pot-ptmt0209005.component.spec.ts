import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0209005Component } from './pot-ptmt0209005.component';

describe('PotPtmt0209005Component', () => {
  let component: PotPtmt0209005Component;
  let fixture: ComponentFixture<PotPtmt0209005Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0209005Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0209005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
