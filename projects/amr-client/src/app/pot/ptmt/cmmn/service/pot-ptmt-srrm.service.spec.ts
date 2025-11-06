import { TestBed, inject } from '@angular/core/testing';
import { PotPtmtSrrmService } from './pot-ptmt-srrm.service';


describe('PotPtmtSrrmService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtSrrmService]
    });
  });

  it('should be created', inject([PotPtmtSrrmService], (service: PotPtmtSrrmService) => {
    expect(service).toBeTruthy();
  }));
});

