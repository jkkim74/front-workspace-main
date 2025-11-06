import { TestBed } from '@angular/core/testing';

import { StatPrintHistoryService } from './print-history.service';

describe('StatPrintHistoryService', () => {
  let service: StatPrintHistoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatPrintHistoryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
