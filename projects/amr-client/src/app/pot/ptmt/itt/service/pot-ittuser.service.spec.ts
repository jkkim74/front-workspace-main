import { TestBed } from '@angular/core/testing';

import { PotIttuserService } from './pot-ittuser.service';

describe('PotIttuserService', () => {
  let service: PotIttuserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotIttuserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
