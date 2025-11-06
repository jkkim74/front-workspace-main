import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic006Component } from './smp-dynamic006.component';

describe('SmpDynamic006Component', () => {
  let component: SmpDynamic006Component;
  let fixture: ComponentFixture<SmpDynamic006Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic006Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic006Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
