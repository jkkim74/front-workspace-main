import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmQuarteryearComponent } from './cmm-quarteryear.component';

describe('CmmQuarteryearComponent', () => {
  let component: CmmQuarteryearComponent;
  let fixture: ComponentFixture<CmmQuarteryearComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmQuarteryearComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmQuarteryearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
