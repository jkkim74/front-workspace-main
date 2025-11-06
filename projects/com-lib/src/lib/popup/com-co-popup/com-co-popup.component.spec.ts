import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoPopupComponent } from './com-co-popup.component';

describe('ComCoPopupComponent', () => {
  let component: ComCoPopupComponent;
  let fixture: ComponentFixture<ComCoPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
