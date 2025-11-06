import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComOrgnTpMltPopupComponent } from './com-orgn-tp-mlt-popup.component';

describe('ComOrgnTpMltPopupComponent', () => {
  let component: ComOrgnTpMltPopupComponent;
  let fixture: ComponentFixture<ComOrgnTpMltPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComOrgnTpMltPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComOrgnTpMltPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
