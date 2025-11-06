import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpComp001Component } from './smp-comp001.component';

describe('SmpComp001Component', () => {
  let component: SmpComp001Component;
  let fixture: ComponentFixture<SmpComp001Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpComp001Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpComp001Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
