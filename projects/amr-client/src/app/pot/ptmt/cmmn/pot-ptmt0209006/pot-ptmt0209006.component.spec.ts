import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0209006Component } from './pot-ptmt0209006.component';

describe('PotPtmt0209006Component', () => {
  let component: PotPtmt0209006Component;
  let fixture: ComponentFixture<PotPtmt0209006Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0209006Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0209006Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
