import { TestBed, inject } from '@angular/core/testing';
import { PotMyptImpvopinService } from './pot-mypt-impvopin.service';

describe('PotMyptImpvopinService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotMyptImpvopinService]
    });
  });

  it('should be created', inject([PotMyptImpvopinService], (service: PotMyptImpvopinService) => {
    expect(service).toBeTruthy();
  }));
});

