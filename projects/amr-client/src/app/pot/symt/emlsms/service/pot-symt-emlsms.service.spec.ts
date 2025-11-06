import { TestBed, inject } from '@angular/core/testing';

import { PotSymtEmlSmsService } from './pot-symt-emlsms.service';

describe('PotSymtEmlSmsService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PotSymtEmlSmsService]
    });
  });

  it('should be created', inject([PotSymtEmlSmsService], (service: PotSymtEmlSmsService) => {
    expect(service).toBeTruthy();
  }));
});
