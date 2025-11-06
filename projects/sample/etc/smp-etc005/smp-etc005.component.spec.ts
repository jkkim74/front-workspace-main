import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpEtc005Component } from './smp-etc005.component';

describe('SmpEtc005Component', () => {
  let component: SmpEtc005Component;
  let fixture: ComponentFixture<SmpEtc005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpEtc005Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpEtc005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
