import { TestBed } from '@angular/core/testing';

import { PotMenuScrnCnctService } from './pot-menu-scrn-cnct.service';

describe('PotMenuScrnCnctService', () => {
  let service: PotMenuScrnCnctService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotMenuScrnCnctService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
