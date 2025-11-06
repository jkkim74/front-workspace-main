import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmImagePopupComponent } from './cmm-image-popup.component';

describe('CmmImagePopupComponent', () => {
  let component: CmmImagePopupComponent;
  let fixture: ComponentFixture<CmmImagePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmImagePopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmImagePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
