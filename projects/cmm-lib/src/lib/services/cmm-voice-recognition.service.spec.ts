import { TestBed } from '@angular/core/testing';

import { CmmVoiceRecognitionService } from './cmm-voice-recognition.service';

describe('CmmVoiceRecognitionService', () => {
  let service: CmmVoiceRecognitionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmmVoiceRecognitionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
