import { TestBed } from '@angular/core/testing';

import { PotPopupService } from './pot-popup.service';

describe('PotPopupService', () => {
  let service: PotPopupService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotPopupService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
