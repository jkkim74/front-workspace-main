import { TestBed } from '@angular/core/testing';

import { SmpCompImportService } from './smp-comp-import.service';

describe('SmpCompImportService', () => {
  let service: SmpCompImportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SmpCompImportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
