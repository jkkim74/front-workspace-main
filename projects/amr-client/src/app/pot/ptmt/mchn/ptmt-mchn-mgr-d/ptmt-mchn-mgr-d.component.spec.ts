import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MchnMgrDComponent } from './ptmt-mchn-mgr-d.component';

describe('MchnMgrComponent', () => {
  let component: MchnMgrDComponent;
  let fixture: ComponentFixture<MchnMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MchnMgrDComponent]
    });
    fixture = TestBed.createComponent(MchnMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
