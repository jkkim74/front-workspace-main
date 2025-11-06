import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentStateComponent } from './rent-state.component';

describe('RentStateComponent', () => {
  let component: RentStateComponent;
  let fixture: ComponentFixture<RentStateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RentStateComponent]
    });
    fixture = TestBed.createComponent(RentStateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
