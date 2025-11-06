import { TestBed } from '@angular/core/testing';

import { CmmPrintService } from './cmm-print.service';

describe('CmmPrintService', () => {
  let service: CmmPrintService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmPrintService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
