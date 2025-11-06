import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehousePopupComponent } from './warehouse-popup.component';

describe('WarehousePopupComponent', () => {
  let component: WarehousePopupComponent;
  let fixture: ComponentFixture<WarehousePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WarehousePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WarehousePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
