import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmPdfPopupComponent } from './cmm-pdf-popup.component';

describe('CmmPdfPopupComponent', () => {
  let component: CmmPdfPopupComponent;
  let fixture: ComponentFixture<CmmPdfPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmPdfPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmPdfPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
