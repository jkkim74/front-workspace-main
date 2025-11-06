import { TestBed } from '@angular/core/testing';
import { CmmUnitPipe } from './cmm-unit.pipe';

describe('CmmUnitPipe', () => {
  it('create an instance', () => {
    const fixture = TestBed.createComponent(CmmUnitPipe);
    const pipe = fixture.componentInstance;
    // const pipe = new CmmUnitPipe();
    expect(pipe).toBeTruthy();
  });
});
