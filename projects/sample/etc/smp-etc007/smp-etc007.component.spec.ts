import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpEtc007Component } from './smp-etc007.component';

describe('SmpEtc007Component', () => {
  let component: SmpEtc007Component;
  let fixture: ComponentFixture<SmpEtc007Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpEtc007Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpEtc007Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
