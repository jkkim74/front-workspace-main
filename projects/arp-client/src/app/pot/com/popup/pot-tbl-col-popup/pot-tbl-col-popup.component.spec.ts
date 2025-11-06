import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotTblColPopupComponent } from './pot-tbl-col-popup.component';

describe('PotTblColPopupComponent', () => {
  let component: PotTblColPopupComponent;
  let fixture: ComponentFixture<PotTblColPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotTblColPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotTblColPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
