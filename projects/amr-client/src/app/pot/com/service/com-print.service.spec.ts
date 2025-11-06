import { TestBed } from '@angular/core/testing';

import { ComPrintService } from './com-print.service';

describe('ComPrintService', () => {
  let service: ComPrintService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComPrintService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
