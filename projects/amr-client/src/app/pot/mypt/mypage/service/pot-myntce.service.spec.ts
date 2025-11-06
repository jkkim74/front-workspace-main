import { TestBed } from '@angular/core/testing';

import { PotMyntceService } from './pot-myntce.service';

describe('PotMyntceService', () => {
  let service: PotMyntceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotMyntceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
