import { TestBed } from '@angular/core/testing';

import { SymtReliService } from './symt-reli.service';

describe('SymtReliService', () => {
  let service: SymtReliService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SymtReliService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
