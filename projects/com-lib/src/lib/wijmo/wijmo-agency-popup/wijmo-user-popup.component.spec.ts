import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoUserPopupComponent } from './wijmo-user-popup.component';

describe('WijmoUserPopupComponent', () => {
  let component: WijmoUserPopupComponent;
  let fixture: ComponentFixture<WijmoUserPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoUserPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoUserPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
