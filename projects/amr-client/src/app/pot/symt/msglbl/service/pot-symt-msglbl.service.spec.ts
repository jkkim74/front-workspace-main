import { TestBed } from '@angular/core/testing';

import { PotSymtMsglblService } from './pot-symt-msglbl.service';

describe('PotSymtMsglblService', () => {
  let service: PotSymtMsglblService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotSymtMsglblService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
