import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCoMltPopupComponent } from './com-co-mlt-popup.component';

describe('ComCoMltPopupComponent', () => {
  let component: ComCoMltPopupComponent;
  let fixture: ComponentFixture<ComCoMltPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCoMltPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCoMltPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
