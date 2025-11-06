import { TestBed, inject } from '@angular/core/testing';

import { ComQuickMenuService } from './com-quick-menu.service';

describe('ComQuickMenuService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ComQuickMenuService]
    });
  });

  it('should be created', inject([ComQuickMenuService], (service: ComQuickMenuService) => {
    expect(service).toBeTruthy();
  }));
});
