import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmPagingComponent } from './cmm-paging3.component';

describe('CmmPagingComponent', () => {
  let component: CmmPagingComponent;
  let fixture: ComponentFixture<CmmPagingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmPagingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmPagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
