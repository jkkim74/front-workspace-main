import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComEmrgMtrPopupComponent } from './com-emrg-mtr-popup.component';

describe('ComEmrgMtrPopupComponent', () => {
  let component: ComEmrgMtrPopupComponent;
  let fixture: ComponentFixture<ComEmrgMtrPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComEmrgMtrPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComEmrgMtrPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
