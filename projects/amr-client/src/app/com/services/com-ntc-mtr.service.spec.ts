import { TestBed } from '@angular/core/testing';

import { ComNtcMtrService } from './com-ntc-mtr.service';
import { HttpClientModule } from '@angular/common/http';

describe('ComNtcMtrService', () => {
  let service: ComNtcMtrService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule]
    });
    service = TestBed.inject(ComNtcMtrService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
