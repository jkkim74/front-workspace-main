import { TestBed } from '@angular/core/testing';
import { TranslatePipe } from './translate.pipe';

describe('TranslatePipe', () => {
  it('create an instance', () => {
    const fixture = TestBed.createComponent(TranslatePipe);
    const pipe = fixture.componentInstance;
    // const pipe = new TranslatePipe();
    expect(pipe).toBeTruthy();
  });
});
