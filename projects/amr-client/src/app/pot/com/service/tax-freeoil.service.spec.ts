import { TestBed } from '@angular/core/testing';

import { TaxFreeoilService } from './tax-freeoil.service';

describe('TaxFreeoilService', () => {
  let service: TaxFreeoilService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaxFreeoilService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
