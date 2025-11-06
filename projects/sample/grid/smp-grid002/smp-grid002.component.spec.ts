import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid002Component } from './smp-grid002.component';

describe('SmpGrid002Component', () => {
  let component: SmpGrid002Component;
  let fixture: ComponentFixture<SmpGrid002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
