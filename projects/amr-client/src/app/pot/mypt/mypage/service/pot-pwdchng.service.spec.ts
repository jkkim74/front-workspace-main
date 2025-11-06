import { TestBed } from '@angular/core/testing';

import { PotPwdchngService } from './pot-pwdchng.service';

describe('PotPwdchngService', () => {
  let service: PotPwdchngService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotPwdchngService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
