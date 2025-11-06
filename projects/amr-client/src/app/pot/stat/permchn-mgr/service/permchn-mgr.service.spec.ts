import { TestBed } from '@angular/core/testing';

import { PermchnMgrService } from './permchn-mgr.service';

describe('PermchnMgrService', () => {
  let service: PermchnMgrService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PermchnMgrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
