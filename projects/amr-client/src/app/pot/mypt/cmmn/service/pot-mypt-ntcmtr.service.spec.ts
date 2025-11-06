import { TestBed, inject } from '@angular/core/testing';

import { PotMyptNtcMtrService } from './pot-mypt-ntcmtr.service';

describe('PotMyptNtcMtrService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotMyptNtcMtrService]
    });
  });

  it('should be created', inject([PotMyptNtcMtrService], (service: PotMyptNtcMtrService) => {
    expect(service).toBeTruthy();
  }));
});

