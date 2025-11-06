import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmPrintBtnComponent } from './cmm-print-btn.component';

describe('CmmPrintBtnComponent', () => {
  let component: CmmPrintBtnComponent;
  let fixture: ComponentFixture<CmmPrintBtnComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmPrintBtnComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmPrintBtnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
