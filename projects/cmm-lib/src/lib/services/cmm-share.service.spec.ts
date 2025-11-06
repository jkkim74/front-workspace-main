import { TestBed, inject } from '@angular/core/testing';

import { CmmShareService } from './cmm-share.service';

describe('CmmShareService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CmmShareService]
    });
  });

  it('should be created', inject([CmmShareService], (service: CmmShareService) => {
    expect(service).toBeTruthy();
  }));
});
