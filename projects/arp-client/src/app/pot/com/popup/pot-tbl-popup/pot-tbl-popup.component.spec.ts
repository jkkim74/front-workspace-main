import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotTblPopupComponent } from './pot-tbl-popup.component';

describe('PotTblPopupComponent', () => {
  let component: PotTblPopupComponent;
  let fixture: ComponentFixture<PotTblPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotTblPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotTblPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
