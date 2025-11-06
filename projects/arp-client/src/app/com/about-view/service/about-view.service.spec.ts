import { TestBed, inject } from '@angular/core/testing';

import { AboutViewService } from './about-view.service';
import { HttpClientModule } from '@angular/common/http';

describe('AboutViewService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule
      ],
      providers: [AboutViewService]
    });
  });

  it('should be created', inject([AboutViewService], (service: AboutViewService) => {
    expect(service).toBeTruthy();
  }));
});
