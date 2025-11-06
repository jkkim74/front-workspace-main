import { TestBed } from '@angular/core/testing';

import { MenuListService } from './menu-list.service';
import { HttpClientModule } from '@angular/common/http';

describe('MenuListService', () => {
  let service: MenuListService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule]
    });
    service = TestBed.inject(MenuListService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

