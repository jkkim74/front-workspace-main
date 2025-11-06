import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComNtcMtrPopupComponent } from './com-ntc-mtr-popup.component';

describe('ComNtcMtrPopupComponent', () => {
  let component: ComNtcMtrPopupComponent;
  let fixture: ComponentFixture<ComNtcMtrPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComNtcMtrPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComNtcMtrPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
