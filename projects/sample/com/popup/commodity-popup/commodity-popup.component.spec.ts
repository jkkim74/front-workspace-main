import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CommodityPopupComponent } from './commodity-popup.component';

describe('CommodityPopupComponent', () => {
  let component: CommodityPopupComponent;
  let fixture: ComponentFixture<CommodityPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CommodityPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CommodityPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
