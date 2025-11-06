import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComEmpPopupComponent } from './com-emp-popup.component';

describe('ComEmpPopupComponent', () => {
  let component: ComEmpPopupComponent;
  let fixture: ComponentFixture<ComEmpPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComEmpPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComEmpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
