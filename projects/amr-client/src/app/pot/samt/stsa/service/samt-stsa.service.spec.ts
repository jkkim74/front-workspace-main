import { TestBed } from '@angular/core/testing';

import { SamtStsaService } from './samt-stsa.service';

describe('SamtLisaService', () => {
  let service: SamtStsaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SamtStsaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
