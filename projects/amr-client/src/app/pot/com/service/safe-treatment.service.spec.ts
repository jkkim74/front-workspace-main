import { TestBed } from '@angular/core/testing';

import { SafeTreatmentService } from './safe-treatment.service';

describe('SafeTreatmentService', () => {
  let service: SafeTreatmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SafeTreatmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
