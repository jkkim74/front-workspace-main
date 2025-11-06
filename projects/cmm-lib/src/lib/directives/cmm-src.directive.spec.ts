import { TestBed } from '@angular/core/testing';
import { CmmSrcDirective } from './cmm-src.directive';

describe('CmmSrcDirective', () => {
  it('should create an instance', () => {
    const fixture = TestBed.createComponent(CmmSrcDirective);
    const directive = fixture.componentInstance;
    // const directive = new CmmSrcDirective();
    expect(directive).toBeTruthy();
  });
});
