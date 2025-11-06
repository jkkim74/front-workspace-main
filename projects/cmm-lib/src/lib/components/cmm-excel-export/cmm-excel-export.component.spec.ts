import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmExcelExportComponent } from './cmm-excel-export.component';

describe('CmmExcelExportComponent', () => {
  let component: CmmExcelExportComponent;
  let fixture: ComponentFixture<CmmExcelExportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmExcelExportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmExcelExportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
