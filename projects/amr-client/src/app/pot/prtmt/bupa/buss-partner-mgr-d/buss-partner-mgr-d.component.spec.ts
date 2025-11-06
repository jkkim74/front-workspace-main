import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BussPartnerMgrDComponent } from './buss-partner-mgr-d.component';

describe('BussPartnerMgrDComponent', () => {
  let component: BussPartnerMgrDComponent;
  let fixture: ComponentFixture<BussPartnerMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BussPartnerMgrDComponent]
    });
    fixture = TestBed.createComponent(BussPartnerMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
