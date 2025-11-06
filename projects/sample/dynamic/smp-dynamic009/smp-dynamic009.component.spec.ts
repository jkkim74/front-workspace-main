import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic009Component } from './smp-dynamic009.component';

describe('SmpDynamic009Component', () => {
  let component: SmpDynamic009Component;
  let fixture: ComponentFixture<SmpDynamic009Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic009Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic009Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
