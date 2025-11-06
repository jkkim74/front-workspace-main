import { TestBed } from '@angular/core/testing';

import { PotMyinfoService } from './pot-myinfo.service';

describe('PotMyinfoService', () => {
  let service: PotMyinfoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotMyinfoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
