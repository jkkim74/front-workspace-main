import { TestBed, inject } from '@angular/core/testing';
import { PotPtmtComnCdService } from './pot-ptmt-comncd.service';


describe('PotPtmtComnCdService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtComnCdService]
    });
  });

  it('should be created', inject([PotPtmtComnCdService], (service: PotPtmtComnCdService) => {
    expect(service).toBeTruthy();
  }));
});
