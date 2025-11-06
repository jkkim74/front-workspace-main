import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic007Component } from './smp-dynamic007.component';

describe('SmpDynamic007Component', () => {
  let component: SmpDynamic007Component;
  let fixture: ComponentFixture<SmpDynamic007Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic007Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic007Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
