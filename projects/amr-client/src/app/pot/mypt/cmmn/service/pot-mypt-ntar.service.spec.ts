import { TestBed, inject } from '@angular/core/testing';

import { PotMyptNtarService } from './pot-mypt-ntar.service';

describe('PotMyptNtarService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotMyptNtarService]
    });
  });

  it('should be created', inject([PotMyptNtarService], (service: PotMyptNtarService) => {
    expect(service).toBeTruthy();
  }));
});

