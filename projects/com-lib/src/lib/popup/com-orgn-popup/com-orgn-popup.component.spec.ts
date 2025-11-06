import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComOrgnPopupComponent } from './com-orgn-popup.component';

describe('ComOrgnPopupComponent', () => {
  let component: ComOrgnPopupComponent;
  let fixture: ComponentFixture<ComOrgnPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComOrgnPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComOrgnPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
