import { TestBed, inject } from '@angular/core/testing';

import { PotPtmtQestService } from './pot-ptmt-qest.service';

describe('PotPtmtQestService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtQestService]
    });
  });

  it('should be created', inject([PotPtmtQestService], (service: PotPtmtQestService) => {
    expect(service).toBeTruthy();
  }));
});

