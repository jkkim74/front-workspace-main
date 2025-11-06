import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowPicturePopupComponent } from './show-picture-popup.component';

describe('PotMemberPopupComponent', () => {
  let component: ShowPicturePopupComponent;
  let fixture: ComponentFixture<ShowPicturePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ShowPicturePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ShowPicturePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
