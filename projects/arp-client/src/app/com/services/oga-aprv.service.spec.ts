import { TestBed } from '@angular/core/testing';

import { OgaAprvService } from './oga-aprv.service';

describe('OgaAprvService', () => {
  let service: OgaAprvService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OgaAprvService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
