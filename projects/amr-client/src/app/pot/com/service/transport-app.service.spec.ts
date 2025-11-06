import { TestBed } from '@angular/core/testing';

import { TransportAppService } from './transport-app.service';

describe('TransportAppService', () => {
  let service: TransportAppService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TransportAppService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
