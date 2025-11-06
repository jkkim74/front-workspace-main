import { TestBed } from '@angular/core/testing';

import { CmmOpenAiService } from './cmm-open-ai.service';

describe('CmmOpenAiService', () => {
  let service: CmmOpenAiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmOpenAiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
