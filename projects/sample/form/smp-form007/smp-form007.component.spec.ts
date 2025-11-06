import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm007Component } from './smp-form007.component';

describe('SmpForm007Component', () => {
  let component: SmpForm007Component;
  let fixture: ComponentFixture<SmpForm007Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm007Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm007Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
