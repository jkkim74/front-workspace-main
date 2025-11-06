import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComScrnIdPopupComponent } from './com-scrn-id-popup.component';

describe('ComScrnIdPopupComponent', () => {
  let component: ComScrnIdPopupComponent;
  let fixture: ComponentFixture<ComScrnIdPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComScrnIdPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComScrnIdPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
