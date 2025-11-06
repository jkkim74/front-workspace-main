import { TestBed } from '@angular/core/testing';
import { CodePipe } from './code.pipe';
import { CmmCodeService } from '../services/cmm-code.service';
import { HttpClientModule } from '@angular/common/http';

describe('CodePipe', () => {
  let pipe: CodePipe;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ HttpClientModule ],
      declarations: [ CodePipe ]
    })
    .compileComponents();

    const codeService = TestBed.inject(CmmCodeService);
    codeService.cntyCdList = [{item: 'KR', itemNm: 'Korea'}];
    codeService.currCdList = [{item: 'KOR', itemNm: 'Won'}];
    codeService.orgnMgmtCdList = [{item: 'CUPIA', itemNm: 'CUPIA'}];
    codeService.codeList = new Map();
    codeService.codeList.set('COM_0016', [{item: 'Y', itemNm: 'Yes'}]);
    pipe = new CodePipe(codeService);
  });

  it('Pipe create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('CNTY_CD transform', () => {
    const result = pipe.transform('KR', 'CNTY_CD');
    expect(result).toBe('Korea');
  });

  it('CURR_CD transform', () => {
    const result = pipe.transform('KOR', 'CURR_CD');
    expect(result).toBe('Won');
  });

  it('ORGN transform', () => {
    const result = pipe.transform('CUPIA', 'ORGN_MGMT_CD');
    expect(result).toBe('CUPIA');
  });

  it('CODE transform', () => {
    pipe.transform('Y', 'COM_0018');
    pipe.transform('N', 'COM_0016');
    
    const result = pipe.transform('Y', 'COM_0016', 'CodeLabel');
    expect(result).toBe('Y | Yes');
  });
});
