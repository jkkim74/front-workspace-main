import { TestBed, inject } from '@angular/core/testing';

import { ComServerDataService } from './com-server-data.service';

describe('ComServerDataService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ComServerDataService]
    });
  });

  it('should be created', inject([ComServerDataService], (service: ComServerDataService) => {
    expect(service).toBeTruthy();
  }));
});
