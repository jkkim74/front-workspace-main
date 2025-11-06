import { TestBed, inject } from '@angular/core/testing';
import { PotPtmtCrptService } from './pot-ptmt-crpt.service';

describe('PotPtmtCrptService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtCrptService]
    });
  });

  it('should be created', inject([PotPtmtCrptService], (service: PotPtmtCrptService) => {
    expect(service).toBeTruthy();
  }));
});
