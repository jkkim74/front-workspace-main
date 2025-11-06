import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComIttPopupComponent } from './com-itt-popup.component';

describe('ComIttPopupComponent', () => {
  let component: ComIttPopupComponent;
  let fixture: ComponentFixture<ComIttPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComIttPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComIttPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
