import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PotDcshViewPopupComponent } from './pot-dcsh-view-popup.component';

describe('PotDcshViewPopupComponent', () => {
  let component: PotDcshViewPopupComponent;
  let fixture: ComponentFixture<PotDcshViewPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PotDcshViewPopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PotDcshViewPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
