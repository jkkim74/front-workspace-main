import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentalStateComponent } from './rental-state.component';

describe('RentalStateComponent', () => {
  let component: RentalStateComponent;
  let fixture: ComponentFixture<RentalStateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RentalStateComponent]
    });
    fixture = TestBed.createComponent(RentalStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
