import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmDateSelectComponent } from './cmm-date-select.component';

describe('CmmDateSelectComponent', () => {
  let component: CmmDateSelectComponent;
  let fixture: ComponentFixture<CmmDateSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmDateSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmDateSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
