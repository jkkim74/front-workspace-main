import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotSymt0305002Component } from './pot-symt0305002.component';

describe('PotSymt0305002Component', () => {
  let component: PotSymt0305002Component;
  let fixture: ComponentFixture<PotSymt0305002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotSymt0305002Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotSymt0305002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
