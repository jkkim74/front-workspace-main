import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpForm015Component } from './smp-form015.component';

describe('SmpForm015Component', () => {
  let component: SmpForm015Component;
  let fixture: ComponentFixture<SmpForm015Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpForm015Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpForm015Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
