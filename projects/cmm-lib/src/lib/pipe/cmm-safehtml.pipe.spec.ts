import { TestBed } from '@angular/core/testing';
import { CmmSafehtmlPipe } from './cmm-safehtml.pipe';

describe('CmmSafehtmlPipe', () => {
  it('create an instance', () => {
    const fixture = TestBed.createComponent(CmmSafehtmlPipe);
    const pipe = fixture.componentInstance;
    // const pipe = new CmmSafehtmlPipe();
    expect(pipe).toBeTruthy();
  });
});
