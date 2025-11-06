import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmPagingComponent2 } from './cmm-paging2.component';

describe('CmmPagingComponent2', () => {
  let component: CmmPagingComponent2;
  let fixture: ComponentFixture<CmmPagingComponent2>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmPagingComponent2 ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmPagingComponent2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
