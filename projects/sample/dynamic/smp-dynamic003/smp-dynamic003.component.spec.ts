import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic003Component } from './smp-dynamic003.component';

describe('SmpDynamic003Component', () => {
  let component: SmpDynamic003Component;
  let fixture: ComponentFixture<SmpDynamic003Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic003Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic003Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
