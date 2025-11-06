import { TestBed } from '@angular/core/testing';

import { CmmPrintHitoryService } from './cmm-print-hitory.service';

describe('CmmPrintHitoryService', () => {
  let service: CmmPrintHitoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmPrintHitoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
