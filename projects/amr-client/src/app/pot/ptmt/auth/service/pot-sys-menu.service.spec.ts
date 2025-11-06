import { TestBed } from '@angular/core/testing';

import { PotSysMenuService } from './pot-sys-menu.service';

describe('PotSysMenuService', () => {
  let service: PotSysMenuService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PotSysMenuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
