import { TestBed, inject } from '@angular/core/testing';
import { PotMyptFaqService } from './pot-mypt-faq.service';


describe('PotMyptFaqService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotMyptFaqService]
    });
  });

  it('should be created', inject([PotMyptFaqService], (service: PotMyptFaqService) => {
    expect(service).toBeTruthy();
  }));
});

