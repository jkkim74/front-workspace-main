import { TestBed } from '@angular/core/testing';
import { MessageformatPipe } from './messageformat.pipe';

describe('MessageformatPipe', () => {
  it('create an instance', () => {
    const fixture = TestBed.createComponent(MessageformatPipe);
    const pipe = fixture.componentInstance;
    // const pipe = new MessageformatPipe();
    expect(pipe).toBeTruthy();
  });
});
