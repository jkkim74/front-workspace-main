import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpTab005Component } from './smp-tab005.component';

describe('SmpTab005Component', () => {
  let component: SmpTab005Component;
  let fixture: ComponentFixture<SmpTab005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpTab005Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpTab005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
