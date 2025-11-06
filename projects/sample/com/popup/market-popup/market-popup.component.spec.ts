import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketPopupComponent } from './market-popup.component';

describe('MarketPopupComponent', () => {
  let component: MarketPopupComponent;
  let fixture: ComponentFixture<MarketPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MarketPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
