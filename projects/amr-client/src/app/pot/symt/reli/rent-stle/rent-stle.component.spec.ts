import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentStleComponent } from './rent-stle.component';

describe('RentStleComponent', () => {
  let component: RentStleComponent;
  let fixture: ComponentFixture<RentStleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RentStleComponent]
    });
    fixture = TestBed.createComponent(RentStleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
