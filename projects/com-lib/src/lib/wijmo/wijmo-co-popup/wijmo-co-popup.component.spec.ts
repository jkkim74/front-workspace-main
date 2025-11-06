import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoCoPopupComponent } from './wijmo-co-popup.component';

describe('WijmoCoPopupComponent', () => {
  let component: WijmoCoPopupComponent;
  let fixture: ComponentFixture<WijmoCoPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoCoPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoCoPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
