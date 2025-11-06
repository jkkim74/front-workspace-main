import { TestBed } from '@angular/core/testing';
import { CmmSvrUrlDirective } from './cmm-svr-url.directive';

describe('CmmSvrUrlDirective', () => {
  it('should create an instance', () => {
    const fixture = TestBed.createComponent(CmmSvrUrlDirective);
    const directive = fixture.componentInstance;
    // const directive = new CmmSvrUrlDirective();
    expect(directive).toBeTruthy();
  });
});
