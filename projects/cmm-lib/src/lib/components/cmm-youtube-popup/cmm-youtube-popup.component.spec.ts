import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmYoutubePopupComponent } from './cmm-youtube-popup.component';

describe('CmmYoutubePopupComponent', () => {
  let component: CmmYoutubePopupComponent;
  let fixture: ComponentFixture<CmmYoutubePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmYoutubePopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmYoutubePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
