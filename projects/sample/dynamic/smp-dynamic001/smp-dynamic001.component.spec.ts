import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic001Component } from './smp-dynamic001.component';

describe('SmpDynamic001Component', () => {
  let component: SmpDynamic001Component;
  let fixture: ComponentFixture<SmpDynamic001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
