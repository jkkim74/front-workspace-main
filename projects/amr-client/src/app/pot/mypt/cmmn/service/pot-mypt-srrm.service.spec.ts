import { TestBed, inject } from '@angular/core/testing';
import { PotMyptSrrmService } from './pot-mypt-srrm.service';


describe('PotMyptSrrmService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotMyptSrrmService]
    });
  });

  it('should be created', inject([PotMyptSrrmService], (service: PotMyptSrrmService) => {
    expect(service).toBeTruthy();
  }));
});

