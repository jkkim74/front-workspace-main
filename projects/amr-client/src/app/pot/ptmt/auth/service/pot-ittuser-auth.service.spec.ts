import { TestBed } from '@angular/core/testing';

import { PotIttuserAuthService } from './pot-ittuser-auth.service';

describe('PotIttuserAuthService', () => {
  let service: PotIttuserAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotIttuserAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
