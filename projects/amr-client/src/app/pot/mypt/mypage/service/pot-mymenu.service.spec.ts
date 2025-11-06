import { TestBed } from '@angular/core/testing';

import { PotMymenuService } from './pot-mymenu.service';

describe('PotMymenuService', () => {
  let service: PotMymenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotMymenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
