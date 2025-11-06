import { TestBed } from '@angular/core/testing';

import { ComSymtHolidayService } from './com-symt-holiday-service.service';

describe('ComSymtHolidayService', () => {
  let service: ComSymtHolidayService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComSymtHolidayService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
