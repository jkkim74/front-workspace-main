import { TestBed, inject } from '@angular/core/testing';

import { MainViewService } from './main-view.service';
import { HttpClientModule } from '@angular/common/http';

describe('MainViewService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule
      ],
      providers: [MainViewService]
    });
  });

  it('should be created', inject([MainViewService], (service: MainViewService) => {
    expect(service).toBeTruthy();
  }));
});
