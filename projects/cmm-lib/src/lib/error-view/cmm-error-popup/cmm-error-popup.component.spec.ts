import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmErrorPopupComponent } from './cmm-error-popup.component';

describe('CmmErrorPopupComponent', () => {
  let component: CmmErrorPopupComponent;
  let fixture: ComponentFixture<CmmErrorPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmErrorPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmErrorPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
