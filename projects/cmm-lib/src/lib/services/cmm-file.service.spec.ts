import { TestBed } from '@angular/core/testing';

import { CmmFileService } from './cmm-file.service';

describe('CmmFileService', () => {
  let service: CmmFileService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmFileService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
