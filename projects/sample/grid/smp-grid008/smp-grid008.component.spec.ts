import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid008Component } from './smp-grid008.component';

describe('SmpGrid008Component', () => {
  let component: SmpGrid008Component;
  let fixture: ComponentFixture<SmpGrid008Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid008Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid008Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
