import { TestBed, inject } from '@angular/core/testing';
import { PotPtmtFaqService } from './pot-ptmt-faq.service';


describe('PotPtmtFaqService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotPtmtFaqService]
    });
  });

  it('should be created', inject([PotPtmtFaqService], (service: PotPtmtFaqService) => {
    expect(service).toBeTruthy();
  }));
});

