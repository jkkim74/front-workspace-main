import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmExcelImportComponent } from './cmm-excel-import.component';

describe('CmmExcelImportComponent', () => {
  let component: CmmExcelImportComponent;
  let fixture: ComponentFixture<CmmExcelImportComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmExcelImportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmExcelImportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
