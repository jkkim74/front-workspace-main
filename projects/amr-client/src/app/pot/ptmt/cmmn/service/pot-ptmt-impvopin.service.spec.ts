import { TestBed, inject } from '@angular/core/testing';
import { PotPtmtImpvopinService } from './pot-ptmt-impvopin.service';


describe('PotPtmtImpvopinService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtImpvopinService]
    });
  });

  it('should be created', inject([PotPtmtImpvopinService], (service: PotPtmtImpvopinService) => {
    expect(service).toBeTruthy();
  }));
});

