import { TestBed, inject } from '@angular/core/testing';

import { PotPtmtNtarService } from './pot-ptmt-ntar.service';

describe('PotPtmtNtarService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtNtarService]
    });
  });

  it('should be created', inject([PotPtmtNtarService], (service: PotPtmtNtarService) => {
    expect(service).toBeTruthy();
  }));
});

