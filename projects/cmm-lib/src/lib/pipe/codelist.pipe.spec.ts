import { CodelistPipe } from './codelist.pipe';

describe('CodelistPipe', () => {
  const pipe = new CodelistPipe();

  it('transform code', () => {
    const codeList = [{item: 'Y', itemNm: 'Yes'}];
    expect(pipe.transform('Y', codeList)).toBe('Yes');

    expect(pipe.transform('Y', codeList, 'CodeLabel')).toBe('Y | Yes');

    expect(pipe.transform('N', codeList)).toBe('N');
  });

  it('transform code: No codelist', () => {
    const codeList = [];
    expect(pipe.transform('Y', codeList, '')).toBe('Y');
  });
});
