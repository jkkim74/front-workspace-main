import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlvryComMgrComponent } from './dlvry-com-mgr.component';

describe('DlvryComMgrComponent', () => {
  let component: DlvryComMgrComponent;
  let fixture: ComponentFixture<DlvryComMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DlvryComMgrComponent]
    });
    fixture = TestBed.createComponent(DlvryComMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
