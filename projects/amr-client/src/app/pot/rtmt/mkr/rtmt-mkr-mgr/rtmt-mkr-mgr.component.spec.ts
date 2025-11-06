import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtmtMkrMgrComponent } from './rtmt-mkr-mgr.component';

describe('RtmtMkrMgrComponent', () => {
  let component: RtmtMkrMgrComponent;
  let fixture: ComponentFixture<RtmtMkrMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RtmtMkrMgrComponent]
    });
    fixture = TestBed.createComponent(RtmtMkrMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
