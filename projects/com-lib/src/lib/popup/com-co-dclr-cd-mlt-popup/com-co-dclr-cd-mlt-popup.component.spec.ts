import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoDclrCdMltPopupComponent } from './com-co-dclr-cd-mlt-popup.component';

describe('ComCoDclrCdMltPopupComponent', () => {
  let component: ComCoDclrCdMltPopupComponent;
  let fixture: ComponentFixture<ComCoDclrCdMltPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoDclrCdMltPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoDclrCdMltPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
