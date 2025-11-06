import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PicturePopupComponent } from './picture-popup.component';

describe('PotMemberPopupComponent', () => {
  let component: PicturePopupComponent;
  let fixture: ComponentFixture<PicturePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PicturePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PicturePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
