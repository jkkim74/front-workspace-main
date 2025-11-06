import { TestBed } from '@angular/core/testing';

import { SymtPeimService } from './symt-peim.service';

describe('SymtPeimService', () => {
  let service: SymtPeimService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SymtPeimService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
