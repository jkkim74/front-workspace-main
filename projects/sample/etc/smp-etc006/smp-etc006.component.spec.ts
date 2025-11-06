import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpEtc006Component } from './smp-etc006.component';

describe('SmpEtc006Component', () => {
  let component: SmpEtc006Component;
  let fixture: ComponentFixture<SmpEtc006Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpEtc006Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpEtc006Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
