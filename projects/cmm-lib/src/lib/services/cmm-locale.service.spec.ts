import { TestBed } from '@angular/core/testing';

import { CmmLocaleService } from './cmm-locale.service';

describe('CmmLocaleService', () => {
  let service: CmmLocaleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmLocaleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
