import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GrpMchnMgrComponent } from './grp-mchn-mgr-d.component';

describe('GrpMchnMgrComponent', () => {
  let component: GrpMchnMgrComponent;
  let fixture: ComponentFixture<GrpMchnMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GrpMchnMgrComponent]
    });
    fixture = TestBed.createComponent(GrpMchnMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
