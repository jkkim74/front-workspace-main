import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotPtmt0210002Component } from './pot-ptmt0210002.component';

describe('PotPtmt0210002Component', () => {
  let component: PotPtmt0210002Component;
  let fixture: ComponentFixture<PotPtmt0210002Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotPtmt0210002Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotPtmt0210002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
