import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid007Component } from './smp-grid007.component';

describe('SmpGrid007Component', () => {
  let component: SmpGrid007Component;
  let fixture: ComponentFixture<SmpGrid007Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid007Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid007Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
