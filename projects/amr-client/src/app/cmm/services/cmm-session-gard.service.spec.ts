import { TestBed } from '@angular/core/testing';

import { CmmSessionGardService } from './cmm-session-gard.service';
import { ToastrModule } from 'ngx-toastr';
import { HttpClientModule } from '@angular/common/http';

describe('CmmSessionGardService', () => {
  let service: CmmSessionGardService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        ToastrModule.forRoot()
      ]
    });
    service = TestBed.inject(CmmSessionGardService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
