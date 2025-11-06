import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmIconSelectComponent } from './cmm-icon-select.component';

describe('CmmIconSelectComponent', () => {
  let component: CmmIconSelectComponent;
  let fixture: ComponentFixture<CmmIconSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmIconSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmIconSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
