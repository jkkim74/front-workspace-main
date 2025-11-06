import { TestBed } from '@angular/core/testing';

import { PotIttAuthService } from './pot-itt-auth.service';

describe('PotIttAuthService', () => {
  let service: PotIttAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotIttAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
