import { TestBed, inject } from '@angular/core/testing';

import { PotSymtPrmtService } from './pot-symt-prmt.service';

describe('PotiSmPrmtService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotSymtPrmtService]
    });
  });

  it('should be created', inject([PotSymtPrmtService], (service: PotSymtPrmtService) => {
    expect(service).toBeTruthy();
  }));
});
