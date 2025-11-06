import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StateMgrComponent } from './state-mgr.component';

describe('StateMgrComponent', () => {
  let component: StateMgrComponent;
  let fixture: ComponentFixture<StateMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [StateMgrComponent]
    });
    fixture = TestBed.createComponent(StateMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
