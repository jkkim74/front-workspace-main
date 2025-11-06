import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { CmmNumberPipe } from './cmm-number.pipe';

describe('CmmNumberPipe', () => {
  registerLocaleData(localeFr);

  const pipe = new CmmNumberPipe();
  it('transform number', () => {
    expect(pipe.transform(1000000)).toBe('1 000 000');
  });
});
