import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComBaseInfoLoadPopupComponent } from './com-base-info-load-popup.component';

describe('ComBaseInfoLoadPopupComponent', () => {
  let component: ComBaseInfoLoadPopupComponent;
  let fixture: ComponentFixture<ComBaseInfoLoadPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComBaseInfoLoadPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComBaseInfoLoadPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
