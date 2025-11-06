import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeliMgrComponent } from './deli-mgr.component';

describe('DeliMgrComponent', () => {
  let component: DeliMgrComponent;
  let fixture: ComponentFixture<DeliMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeliMgrComponent]
    });
    fixture = TestBed.createComponent(DeliMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
