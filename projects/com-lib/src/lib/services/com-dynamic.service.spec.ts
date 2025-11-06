import { TestBed } from '@angular/core/testing';

import { ComDynamicService } from './com-dynamic.service';

describe('ComDynamicService', () => {
  let service: ComDynamicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComDynamicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
