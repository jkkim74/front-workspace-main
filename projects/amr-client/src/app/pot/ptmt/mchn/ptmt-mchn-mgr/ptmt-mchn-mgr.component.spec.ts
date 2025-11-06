import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MchnMgrComponent } from './ptmt-mchn-mgr.component';

describe('MchnMgrComponent', () => {
  let component: MchnMgrComponent;
  let fixture: ComponentFixture<MchnMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MchnMgrComponent]
    });
    fixture = TestBed.createComponent(MchnMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
