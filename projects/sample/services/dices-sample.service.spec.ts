import { TestBed, inject } from '@angular/core/testing';

import { DicesSampleService } from './dices-sample.service';

describe('DicesSampleService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [DicesSampleService]
    });
  });

  it('should be created', inject([DicesSampleService], (service: DicesSampleService) => {
    expect(service).toBeTruthy();
  }));
});
