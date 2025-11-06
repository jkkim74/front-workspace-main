import { TestBed, inject } from '@angular/core/testing';
import { PotPtmtManlService } from './pot-ptmt-manl.service';


describe('PotPtmtManlService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtManlService]
    });
  });

  it('should be created', inject([PotPtmtManlService], (service: PotPtmtManlService) => {
    expect(service).toBeTruthy();
  }));
});

