import { TestBed, inject } from '@angular/core/testing';

import { ComImpvOpinService } from './com-impv-opin.service';

describe('ComImpvOpinService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ComImpvOpinService]
    });
  });

  it('should be created', inject([ComImpvOpinService], (service: ComImpvOpinService) => {
    expect(service).toBeTruthy();
  }));
});
