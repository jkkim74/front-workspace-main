import { TestBed } from '@angular/core/testing';
import { CmmValidDirective } from './cmm-valid.directive';

describe('CmmValidDirective', () => {
  it('should create an instance', () => {
    const fixture = TestBed.createComponent(CmmValidDirective);
    const directive = fixture.componentInstance;
    // const directive = new CmmValidDirective();
    expect(directive).toBeTruthy();
  });
});
