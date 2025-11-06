import { TestBed } from '@angular/core/testing';

import { PotSysScrnService } from './pot-sys-scrn.service';

describe('PotSysScrnService', () => {
  let service: PotSysScrnService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotSysScrnService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
