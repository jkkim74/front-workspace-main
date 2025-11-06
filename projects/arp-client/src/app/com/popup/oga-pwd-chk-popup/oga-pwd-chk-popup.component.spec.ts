import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OgaPwdChkPopupComponent } from './oga-pwd-chk-popup.component';

describe('OgaPwdChkPopupComponent', () => {
  let component: OgaPwdChkPopupComponent;
  let fixture: ComponentFixture<OgaPwdChkPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OgaPwdChkPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OgaPwdChkPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
