import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComCntrScnImgePopupComponent } from './com-cntr-scn-imge-popup.component';

describe('ComCntrScnImgePopupComponent', () => {
  let component: ComCntrScnImgePopupComponent;
  let fixture: ComponentFixture<ComCntrScnImgePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComCntrScnImgePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComCntrScnImgePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
