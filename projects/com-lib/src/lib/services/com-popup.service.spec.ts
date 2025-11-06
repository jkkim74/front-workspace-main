import { TestBed, inject } from '@angular/core/testing';

import { ComPopupService } from './com-popup.service';

describe('ComPopupService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ComPopupService]
    });
  });

  it('should be created', inject([ComPopupService], (service: ComPopupService) => {
    expect(service).toBeTruthy();
  }));
});
