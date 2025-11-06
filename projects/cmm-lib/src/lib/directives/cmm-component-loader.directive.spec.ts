import { TestBed } from '@angular/core/testing';
import { CmmComponentLoaderDirective } from './cmm-component-loader.directive';

describe('CmmComponentLoaderDirective', () => {
  it('should create an instance', () => {
    const fixture = TestBed.createComponent(CmmComponentLoaderDirective);
    const directive = fixture.componentInstance;
    // const directive = new CmmComponentLoaderDirective();
    expect(directive).toBeTruthy();
  });
});
