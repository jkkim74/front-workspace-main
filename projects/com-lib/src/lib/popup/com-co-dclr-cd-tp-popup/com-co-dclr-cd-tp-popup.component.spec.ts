import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoDclrCdTpPopupComponent } from './com-co-dclr-cd-tp-popup.component';

describe('ComCoDclrCdTpPopupComponent', () => {
  let component: ComCoDclrCdTpPopupComponent;
  let fixture: ComponentFixture<ComCoDclrCdTpPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoDclrCdTpPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoDclrCdTpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
