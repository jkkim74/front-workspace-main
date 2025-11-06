import { TestBed } from '@angular/core/testing';

import { ComMyMenuService } from './com-my-menu.service';
import { HttpClientModule } from '@angular/common/http';

describe('ComMyMenuService', () => {
  let service: ComMyMenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule]
    });
    service = TestBed.inject(ComMyMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
