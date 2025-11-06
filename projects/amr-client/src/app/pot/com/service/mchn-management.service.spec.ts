import { TestBed } from '@angular/core/testing';

import { MchnManagementService } from './mchn-management.service';

describe('MchnManagementService', () => {
  let service: MchnManagementService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MchnManagementService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
