import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RentMgrComponent } from './rent-mgr.component';

describe('RentMgrComponent', () => {
  let component: RentMgrComponent;
  let fixture: ComponentFixture<RentMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RentMgrComponent]
    });
    fixture = TestBed.createComponent(RentMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
