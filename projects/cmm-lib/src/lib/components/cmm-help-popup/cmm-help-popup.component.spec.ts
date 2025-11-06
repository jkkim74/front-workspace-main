import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmHelpPopupComponent } from './cmm-help-popup.component';

describe('CmmHelpPopupComponent', () => {
  let component: CmmHelpPopupComponent;
  let fixture: ComponentFixture<CmmHelpPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmHelpPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmHelpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
