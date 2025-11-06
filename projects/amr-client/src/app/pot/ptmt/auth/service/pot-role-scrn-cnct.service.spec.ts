import { TestBed } from '@angular/core/testing';

import { PotRoleScrnCnctService } from './pot-role-scrn-cnct.service';

describe('PotRoleScrnCnctService', () => {
  let service: PotRoleScrnCnctService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotRoleScrnCnctService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
