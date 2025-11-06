import { TestBed } from '@angular/core/testing';

import { ComOpenAiService } from './com-open-ai.service';

describe('ComOpenAiService', () => {
  let service: ComOpenAiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComOpenAiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
