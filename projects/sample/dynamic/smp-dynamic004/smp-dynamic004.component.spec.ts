import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic004Component } from './smp-dynamic004.component';

describe('SmpDynamic004Component', () => {
  let component: SmpDynamic004Component;
  let fixture: ComponentFixture<SmpDynamic004Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic004Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic004Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
