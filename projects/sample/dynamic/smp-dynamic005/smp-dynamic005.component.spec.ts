import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic005Component } from './smp-dynamic005.component';

describe('SmpDynamic005Component', () => {
  let component: SmpDynamic005Component;
  let fixture: ComponentFixture<SmpDynamic005Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic005Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic005Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
