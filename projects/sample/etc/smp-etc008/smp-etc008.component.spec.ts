import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpEtc008Component } from './smp-etc008.component';

describe('SmpEtc008Component', () => {
  let component: SmpEtc008Component;
  let fixture: ComponentFixture<SmpEtc008Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpEtc008Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpEtc008Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
