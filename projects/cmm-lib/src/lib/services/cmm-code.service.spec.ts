import { TestBed } from '@angular/core/testing';

import { CmmCodeService } from './cmm-code.service';

describe('CmmCodeService', () => {
  let service: CmmCodeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmCodeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
