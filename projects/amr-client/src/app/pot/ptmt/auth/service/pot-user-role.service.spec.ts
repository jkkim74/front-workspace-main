import { TestBed } from '@angular/core/testing';

import { PotUserRoleService } from './pot-user-role.service';

describe('PotUserRoleService', () => {
  let service: PotUserRoleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotUserRoleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
