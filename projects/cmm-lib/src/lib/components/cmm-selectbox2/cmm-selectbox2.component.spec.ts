import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmSelectbox2Component } from './cmm-selectbox2.component';

describe('CmmSelectbox2Component', () => {
  let component: CmmSelectbox2Component;
  let fixture: ComponentFixture<CmmSelectbox2Component>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmSelectbox2Component ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmSelectbox2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
