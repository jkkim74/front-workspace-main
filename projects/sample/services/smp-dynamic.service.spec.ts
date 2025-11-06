import { TestBed, inject } from '@angular/core/testing';

import { SmpDynamicService } from './smp-dynamic.service';

describe('SmpDynamicService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SmpDynamicService]
    });
  });

  it('should be created', inject([SmpDynamicService], (service: SmpDynamicService) => {
    expect(service).toBeTruthy();
  }));
});
