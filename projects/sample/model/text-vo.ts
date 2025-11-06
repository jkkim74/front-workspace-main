import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class TextVo extends DefaultVo {
  public textInput: string;
  public readOnly: string;
  public maxLength: string;
  public inputType: string;
  public displayType: string;
  public placeholder: string;
  public groupInput: string;
  public selectbox: string;

  public bizNumber: string;
  public phoneNumber: string;
  public noPattern: string;

  public hsCd: string; // HSCode
  public col001: string; // 고지번호
  public clr001: string; // SAD신고 참조번호
  public cag001: string; // 적하목록관리번호

  public sadRefNo: string; // SAD 참조번호
  public cagMgmtNo: string; // 화물관리번호
  public hblRgsrNo: string; // HBL등록번호
  public extrcRqstNo: string; // 적출신청번호
  public extrcRprtNo: string; // 적출보고번호
  public mnfsMdfyRqstNo: string; // 적하목록정정신청번호
  public lclrRqstNo: string; // 목록통관신청번호
  public ldunRqstNo: string; // 하역신청번호
  public ldunRprtNo: string; // 하역보고번호
  public loadRqstNo: string; // 적재신청번호
  public slngMdfyRprtNo: string; // 운항정정보고번호
  public loadModyRqstNo: string; // 적재정정신청번호
  public loadRprtNo: string; // 적재보고번호
  public trnhRqstNo: string; // 환적신청번호
  
  
  public tinNo: string; // TIN번호

  constructor(){
    super();
    
    this.textInput = '';
    this.readOnly = '';
    this.maxLength = '';
    this.inputType = '';
    this.displayType = '';
    this.placeholder = '';
    this.groupInput = '';
    this.selectbox = '';
    
    this.bizNumber = '';
    this.phoneNumber = '';
    this.noPattern = '';

    this.hsCd = '';
    this.col001 = '';
    this.clr001 = '';
    this.cag001 = '';

    this.sadRefNo = '';
    this.cagMgmtNo = '';
    this.hblRgsrNo = '';
    this.extrcRqstNo = '';
    this.extrcRprtNo = '';
    this.mnfsMdfyRqstNo = '';
    this.lclrRqstNo = '';
    this.ldunRqstNo = '';
    this.ldunRprtNo = '';
    this.loadRqstNo = '';
    this.slngMdfyRprtNo = '';
    this.loadModyRqstNo = '';
    this.loadRprtNo = '';
    this.trnhRqstNo = '';
    this.tinNo = '';
  }

  public inputValid = {
    textInput: ValidUtil.maxLength(3),
    maxLength: ValidUtil.maxLength(3),
    hsCd: ValidUtil.hsCd,
    col001: ValidUtil.patternType('col001'),
    clr001: ValidUtil.patternType('clr001'),
    cag001: ValidUtil.patternType('cag001')
  };
}
