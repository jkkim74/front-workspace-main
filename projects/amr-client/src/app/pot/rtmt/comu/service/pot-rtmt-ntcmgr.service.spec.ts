import { TestBed, inject } from '@angular/core/testing';

import { PotRtmtNtcMgrService } from './pot-rtmt-ntcmgr.service';

describe('PotRtmtNtcMgrService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotRtmtNtcMgrService]
    });
  });

  it('should be created', inject([PotRtmtNtcMgrService], (service: PotRtmtNtcMgrService) => {
    expect(service).toBeTruthy();
  }));
});

