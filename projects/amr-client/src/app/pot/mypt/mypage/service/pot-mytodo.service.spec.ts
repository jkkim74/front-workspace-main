import { TestBed } from '@angular/core/testing';

import { PotMytodoService } from './pot-mytodo.service';

describe('PotMytodoService', () => {
  let service: PotMytodoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotMytodoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
