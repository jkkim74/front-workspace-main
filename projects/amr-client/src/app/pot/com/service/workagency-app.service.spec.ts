import { TestBed } from '@angular/core/testing';

import { WorkagencyAppService } from './workagency-app.service';

describe('WorkagencyAppService', () => {
  let service: WorkagencyAppService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WorkagencyAppService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
