import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpDynamic002Component } from './smp-dynamic002.component';

describe('SmpDynamic002Component', () => {
  let component: SmpDynamic002Component;
  let fixture: ComponentFixture<SmpDynamic002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpDynamic002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpDynamic002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
