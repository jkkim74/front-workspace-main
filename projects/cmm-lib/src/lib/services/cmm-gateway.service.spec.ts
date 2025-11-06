import { TestBed, inject } from '@angular/core/testing';

import { CmmGatewayService } from './cmm-gateway.service';

describe('CmmGatewayService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CmmGatewayService]
    });
  });

  it('should be created', inject([CmmGatewayService], (service: CmmGatewayService) => {
    expect(service).toBeTruthy();
  }));
});
