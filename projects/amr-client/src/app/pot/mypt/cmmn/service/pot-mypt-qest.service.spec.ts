import { TestBed, inject } from '@angular/core/testing';

import { PotMyptQestService } from './pot-mypt-qest.service';

describe('PotMyptQestService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotMyptQestService]
    });
  });

  it('should be created', inject([PotMyptQestService], (service: PotMyptQestService) => {
    expect(service).toBeTruthy();
  }));
});

