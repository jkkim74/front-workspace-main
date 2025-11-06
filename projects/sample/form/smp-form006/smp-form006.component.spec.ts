import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm006Component } from './smp-form006.component';

describe('SmpForm006Component', () => {
  let component: SmpForm006Component;
  let fixture: ComponentFixture<SmpForm006Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm006Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm006Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
