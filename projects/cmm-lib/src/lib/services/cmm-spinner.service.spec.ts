import { TestBed } from '@angular/core/testing';

import { CmmSpinnerService } from './cmm-spinner.service';

describe('CmmSpinnerService', () => {
  let service: CmmSpinnerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmSpinnerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
