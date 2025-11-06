import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComOrgnMltPopupComponent } from './com-orgn-mlt-popup.component';

describe('ComOrgnMltPopupComponent', () => {
  let component: ComOrgnMltPopupComponent;
  let fixture: ComponentFixture<ComOrgnMltPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComOrgnMltPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComOrgnMltPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
