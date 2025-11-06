import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComOrgnTpPopupComponent } from './com-orgn-tp-popup.component';

describe('ComOrgnTpPopupComponent', () => {
  let component: ComOrgnTpPopupComponent;
  let fixture: ComponentFixture<ComOrgnTpPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComOrgnTpPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComOrgnTpPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
