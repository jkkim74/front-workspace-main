import { TestBed, inject } from '@angular/core/testing';

import { SmpComCodeService } from './smp-com-code.service';

describe('SmpComCodeService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SmpComCodeService]
    });
  });

  it('should be created', inject([SmpComCodeService], (service: SmpComCodeService) => {
    expect(service).toBeTruthy();
  }));
});
