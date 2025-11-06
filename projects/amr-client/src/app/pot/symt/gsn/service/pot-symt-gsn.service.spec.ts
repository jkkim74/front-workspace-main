import { TestBed, inject } from '@angular/core/testing';

import { PotSymtGsnService } from './pot-symt-gsn.service';

describe('PotSymtGsnService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotSymtGsnService]
    });
  });

  it('should be created', inject([PotSymtGsnService], (service: PotSymtGsnService) => {
    expect(service).toBeTruthy();
  }));
});
