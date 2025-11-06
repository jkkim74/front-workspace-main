import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmWjMultiRowComponent } from './cmm-wj-multi-row.component';

describe('CmmWjMultiRowComponent', () => {
  let component: CmmWjMultiRowComponent;
  let fixture: ComponentFixture<CmmWjMultiRowComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmWjMultiRowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmWjMultiRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
