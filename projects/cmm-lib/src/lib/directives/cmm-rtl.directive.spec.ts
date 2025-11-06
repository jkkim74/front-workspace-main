import { TestBed } from '@angular/core/testing';
import { CmmRtlDirective } from './cmm-rtl.directive';

describe('CmmRtlDirective', () => {
  it('should create an instance', () => {
    const fixture = TestBed.createComponent(CmmRtlDirective);
    const directive = fixture.componentInstance;
    // const directive = new CmmRtlDirective();
    expect(directive).toBeTruthy();
  });
});
