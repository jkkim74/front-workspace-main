import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDocColPopupComponent } from './com-doc-col-popup.component';

describe('ComDocColPopupComponent', () => {
  let component: ComDocColPopupComponent;
  let fixture: ComponentFixture<ComDocColPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComDocColPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComDocColPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
