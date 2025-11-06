import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComIttUserPopupComponent } from './com-itt-user-popup.component';

describe('ComIttUserPopupComponent', () => {
  let component: ComIttUserPopupComponent;
  let fixture: ComponentFixture<ComIttUserPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComIttUserPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComIttUserPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
