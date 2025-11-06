import { TestBed, inject } from '@angular/core/testing';

import { WijmoSampleService } from './wijmo-sample.service';

describe('WijmoSampleService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [WijmoSampleService]
    });
  });

  it('should be created', inject([WijmoSampleService], (service: WijmoSampleService) => {
    expect(service).toBeTruthy();
  }));
});
