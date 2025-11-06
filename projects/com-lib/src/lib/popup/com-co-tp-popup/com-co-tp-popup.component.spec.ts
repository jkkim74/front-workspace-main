import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoTpPopupComponent } from './com-co-tp-popup.component';

describe('ComCoTpPopupComponent', () => {
  let component: ComCoTpPopupComponent;
  let fixture: ComponentFixture<ComCoTpPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoTpPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoTpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
