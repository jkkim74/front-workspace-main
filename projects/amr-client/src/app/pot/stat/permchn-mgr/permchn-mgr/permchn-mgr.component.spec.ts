import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermchnMgrComponent } from './permchn-mgr.component';

describe('PermchnMgrComponent', () => {
  let component: PermchnMgrComponent;
  let fixture: ComponentFixture<PermchnMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PermchnMgrComponent]
    });
    fixture = TestBed.createComponent(PermchnMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
