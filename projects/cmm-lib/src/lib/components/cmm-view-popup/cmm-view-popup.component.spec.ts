import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmViewPopupComponent } from './cmm-view-popup.component';

describe('CmmViewPopupComponent', () => {
  let component: CmmViewPopupComponent;
  let fixture: ComponentFixture<CmmViewPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmViewPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmViewPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
