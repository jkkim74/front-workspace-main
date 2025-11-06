import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmSchdlMonthComponent } from './cmm-schdl-month.component';

describe('CmmSchdlMonthComponent', () => {
  let component: CmmSchdlMonthComponent;
  let fixture: ComponentFixture<CmmSchdlMonthComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmSchdlMonthComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmSchdlMonthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
