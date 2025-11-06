import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpEtc001Component } from './smp-etc001.component';

describe('SmpEtc001Component', () => {
  let component: SmpEtc001Component;
  let fixture: ComponentFixture<SmpEtc001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpEtc001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpEtc001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
