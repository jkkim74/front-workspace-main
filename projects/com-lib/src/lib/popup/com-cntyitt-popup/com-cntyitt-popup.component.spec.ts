import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCntyittPopupComponent } from './com-cntyitt-popup.component';

describe('ComCntyittPopupComponent', () => {
  let component: ComCntyittPopupComponent;
  let fixture: ComponentFixture<ComCntyittPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCntyittPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCntyittPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
