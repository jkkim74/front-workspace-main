import { TestBed } from '@angular/core/testing';

import { ComCompImportService } from './com-comp-import.service';
import { HttpClientModule } from '@angular/common/http';

describe('ComCompImportService', () => {
  let service: ComCompImportService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule]
    });
    service = TestBed.inject(ComCompImportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
