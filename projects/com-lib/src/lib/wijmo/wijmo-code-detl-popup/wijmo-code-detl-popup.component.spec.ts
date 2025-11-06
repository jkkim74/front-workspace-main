import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoCodeDetlPopupComponent } from './wijmo-code-detl-popup.component';

describe('WijmoCodeDetlPopupComponent', () => {
  let component: WijmoCodeDetlPopupComponent;
  let fixture: ComponentFixture<WijmoCodeDetlPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoCodeDetlPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoCodeDetlPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
