import { TestBed } from '@angular/core/testing';

import { CmmLibService } from './cmm-lib.service';

describe('CmmLibService', () => {
  let service: CmmLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
