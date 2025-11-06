import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotSymt0306001Component } from './pot-symt0306001.component';

describe('PotSymt0306001Component', () => {
  let component: PotSymt0306001Component;
  let fixture: ComponentFixture<PotSymt0306001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotSymt0306001Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotSymt0306001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
