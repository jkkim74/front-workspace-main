import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotSymt0305001Component } from './pot-symt0305001.component';

describe('PotSymt0305001Component', () => {
  let component: PotSymt0305001Component;
  let fixture: ComponentFixture<PotSymt0305001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotSymt0305001Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotSymt0305001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
