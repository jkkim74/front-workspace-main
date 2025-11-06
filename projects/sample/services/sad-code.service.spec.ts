import { TestBed, inject } from '@angular/core/testing';

import { SadCodeService } from './sad-code.service';

describe('SadCodeService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SadCodeService]
    });
  });

  it('should be created', inject([SadCodeService], (service: SadCodeService) => {
    expect(service).toBeTruthy();
  }));
});
