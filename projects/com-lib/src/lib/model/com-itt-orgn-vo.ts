import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComIttOrgnVo extends DefaultVo {

  public orgnMgmtCd: string;
  public ittCd: string;
  public ittNm: string;
  public orgnCd: string;
  public orgnNm: string;
  public orgnEngNm: string;
  public orgnDesc: string;
  public orgnSttsCd: string;
  public orgnSttsNm: string;
  public rprsTlphNo: string;
  public rprsFaxNo: string;
  public uprOrgnMgmtCd: string;
  public orgnIndcOrdr: number;
  public useYn: string;
  public delYn: string;
  public frstRegstId: string;
  public frstRgsrDttm: string;
  public lastChprId: string;
  public lastChgDttm: string;
  public locale: string;

  public chkSel: boolean;
  public frstChk: string;
  public inputCds: string;
  public orgnCds: string;
  public orgnCdNot: string;
  public lev: string;

  constructor() {
    super();

    this.orgnMgmtCd = '';
    this.ittCd = '';
    this.ittNm = '';
    this.orgnCd = '';
    this.orgnNm = '';
    this.orgnEngNm = '';
    this.orgnDesc = '';
    this.orgnSttsCd = '';
    this.orgnSttsNm = '';
    this.rprsTlphNo = '';
    this.rprsFaxNo = '';
    this.uprOrgnMgmtCd = '';
    this.orgnIndcOrdr = 0;
    this.useYn = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';

    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
    this.orgnCds = '';
    this.orgnCdNot = '';
    this.lev = '';
  }

  public searchValid = {
    ittCd: ValidUtil.maxLength(5),
    orgnCd: ValidUtil.maxLength(10),
    uprOrgnCd: ValidUtil.maxLength(10),
    orgnNm: ValidUtil.maxLength(150),
    orgnDesc: ValidUtil.maxLength(500),
    orgnSttsCd: ValidUtil.maxLength(2),
    orgnIndcOrdr: ValidUtil.maxLength(22),
    useYn: ValidUtil.maxLength(1),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };

  public inputValid = {
    ittCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    orgnCd: [ValidUtil.required, ValidUtil.maxLength(6)],
    uprOrgnCd: ValidUtil.maxLength(6),
    orgnNm: [ValidUtil.required, ValidUtil.maxLength(150)],
    orgnDesc: ValidUtil.maxLength(500),
    orgnSttsCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    orgnIndcOrdr: [ValidUtil.required, ValidUtil.maxLength(22)],
    useYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };
}
