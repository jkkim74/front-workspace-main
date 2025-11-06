import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComLblPopupComponent } from './com-lbl-popup.component';

describe('ComLblPopupComponent', () => {
  let component: ComLblPopupComponent;
  let fixture: ComponentFixture<ComLblPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComLblPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComLblPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
