import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpTab001Component } from './smp-tab001.component';

describe('SmpTab001Component', () => {
  let component: SmpTab001Component;
  let fixture: ComponentFixture<SmpTab001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpTab001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpTab001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
