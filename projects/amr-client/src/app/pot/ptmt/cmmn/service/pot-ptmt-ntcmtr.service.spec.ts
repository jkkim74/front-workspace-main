import { TestBed, inject } from '@angular/core/testing';

import { PotPtmtNtcMtrService } from './pot-ptmt-ntcmtr.service';

describe('PotPtmtNtcMtrService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtNtcMtrService]
    });
  });

  it('should be created', inject([PotPtmtNtcMtrService], (service: PotPtmtNtcMtrService) => {
    expect(service).toBeTruthy();
  }));
});

