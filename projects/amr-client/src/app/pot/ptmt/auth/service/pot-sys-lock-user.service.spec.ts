import { TestBed } from '@angular/core/testing';

import { PotSysLockUserService } from './pot-sys-lock-user.service';

describe('PotSysLockUserService', () => {
  let service: PotSysLockUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotSysLockUserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
