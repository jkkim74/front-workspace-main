import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpComp002Component } from './smp-comp002.component';

describe('SmpComp002Component', () => {
  let component: SmpComp002Component;
  let fixture: ComponentFixture<SmpComp002Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpComp002Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpComp002Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
