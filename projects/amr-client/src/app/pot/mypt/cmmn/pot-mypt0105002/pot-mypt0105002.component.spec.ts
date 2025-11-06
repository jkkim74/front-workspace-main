import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PotMypt0105002Component } from './pot-mypt0105002.component';

describe('PotMypt0105002Component', () => {
  let component: PotMypt0105002Component;
  let fixture: ComponentFixture<PotMypt0105002Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PotMypt0105002Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PotMypt0105002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
