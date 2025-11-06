import { TestBed } from '@angular/core/testing';

import { BatchOutputService } from './batch-output.service';

describe('BatchOutputService', () => {
  let service: BatchOutputService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BatchOutputService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
