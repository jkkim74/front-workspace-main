import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BussPartnerMgrComponent } from './buss-partner-mgr.component';

describe('BussPartnerMgrComponent', () => {
  let component: BussPartnerMgrComponent;
  let fixture: ComponentFixture<BussPartnerMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BussPartnerMgrComponent]
    });
    fixture = TestBed.createComponent(BussPartnerMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
