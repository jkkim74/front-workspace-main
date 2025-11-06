import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComHsCdVo extends DefaultVo {

  public hsNm: string; // HS코드명
  public hsCd: string; // HS코드
  // public hsAplyStrtDtFrom: string; // HS적용시작일자시작
  // public hsAplyStrtDtTo: string; // HS적용시작일자종료
  public hsAplyStrtDt: string; // HS적용시작일자
  // public hsAplyEndDtFrom: string; // HS적용종료일자시작
  // public hsAplyEndDtTo: string; // HS적용종료일자종료
  public hsAplyEndDt: string; // HS적용종료일자
  public hsClsfNm: string; // HS분류코드명
  public hsClsfCd: string; // HS분류코드
  public uprHsNm: string; // 상위HS코드명
  public uprHsCd: string; // 상위HS코드
  // public uprHsAplyStrtDtFrom: string; // 상위HS적용시작일자시작
  // public uprHsAplyStrtDtTo: string; // 상위HS적용시작일자종료
  public uprHsAplyStrtDt: string; // 상위HS적용시작일자
  public hsDesc: string; // HS설명
  public qtyUt1Nm: string; // 수량단위1코드명
  public qtyUt1Cd: string; // 수량단위1코드
  public qtyUt2Nm: string; // 수량단위2코드명
  public qtyUt2Cd: string; // 수량단위2코드
  public qtyUt3Nm: string; // 수량단위3코드명
  public qtyUt3Cd: string; // 수량단위3코드
  public brndNmWrteYn: string; // 브랜드명기재여부
  public ingrWrteYn: string; // 성분기재여부
  public lastYn: string; // 최종여부
  public delYn: string; // 삭제여부
  public frstRegstId: string; // 최초등록자ID
  // public frstRgsrDttmFrom: string; // 최초등록일시시작
  // public frstRgsrDttmTo: string; // 최초등록일시종료
  public frstRgsrDttm: string; // 최초등록일시
  public lastChprId: string; // 최종변경자ID
  // public lastChgDttmFrom: string; // 최종변경일시시작
  // public lastChgDttmTo: string; // 최종변경일시종료
  public lastChgDttm: string; // 최종변경일시
  public firstChk: boolean; // 최초 여부
  public hsAplyDt: string; // HS적용일자
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.hsNm = '';
    this.hsCd = '';
    // this.hsAplyStrtDtFrom = '';
    // this.hsAplyStrtDtTo = '';
    this.hsAplyStrtDt = '';
    // this.hsAplyEndDtFrom = '';
    // this.hsAplyEndDtTo = '';
    this.hsAplyEndDt = '';
    this.hsClsfNm = '';
    this.hsClsfCd = '';
    this.uprHsNm = '';
    this.uprHsCd = '';
    // this.uprHsAplyStrtDtFrom = '';
    // this.uprHsAplyStrtDtTo = '';
    this.uprHsAplyStrtDt = '';
    this.hsDesc = '';
    this.qtyUt1Nm = '';
    this.qtyUt1Cd = '';
    this.qtyUt2Nm = '';
    this.qtyUt2Cd = '';
    this.qtyUt3Nm = '';
    this.qtyUt3Cd = '';
    this.brndNmWrteYn = '';
    this.ingrWrteYn = '';
    this.lastYn = '';
    this.delYn = '';
    this.frstRegstId = '';
    // this.frstRgsrDttmFrom = '';
    // this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    // this.lastChgDttmFrom = '';
    // this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    this.firstChk = false;
    this.locale = '';
    this.hsAplyDt = '';
  }

  public searchValid = {
    hsCd: ValidUtil.maxLength(18),
    hsAplyStrtDt: ValidUtil.maxLength(8),
    hsAplyEndDt: ValidUtil.maxLength(8),
    hsClsfCd: ValidUtil.maxLength(2),
    uprHsCd: ValidUtil.maxLength(18),
    uprHsAplyStrtDt: ValidUtil.maxLength(8),
    hsDesc: ValidUtil.maxLength(512),
    qtyUt1Cd: ValidUtil.maxLength(3),
    qtyUt2Cd: ValidUtil.maxLength(3),
    qtyUt3Cd: ValidUtil.maxLength(3),
    brndNmWrteYn: ValidUtil.maxLength(1),
    ingrWrteYn: ValidUtil.maxLength(1),
    lastYn: ValidUtil.maxLength(1),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(17),
    frstRgsrDttm: ValidUtil.maxLength(14),
    lastChprId: ValidUtil.maxLength(17),
    lastChgDttm: ValidUtil.maxLength(14)
  };

  public inputValid = {
    hsCd: [ValidUtil.required, ValidUtil.maxLength(18)],
    hsAplyStrtDt: [ValidUtil.required, ValidUtil.maxLength(8)],
    hsAplyEndDt: [ValidUtil.required, ValidUtil.maxLength(8)],
    hsClsfCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    uprHsCd: ValidUtil.maxLength(18),
    uprHsAplyStrtDt: ValidUtil.maxLength(8),
    hsDesc: [ValidUtil.required, ValidUtil.maxLength(512)],
    qtyUt1Cd: [ValidUtil.required, ValidUtil.maxLength(3)],
    qtyUt2Cd: [ValidUtil.required, ValidUtil.maxLength(3)],
    qtyUt3Cd: [ValidUtil.required, ValidUtil.maxLength(3)],
    brndNmWrteYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    ingrWrteYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    lastYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    delYn: [ValidUtil.required, ValidUtil.maxLength(1)],
    frstRegstId: [ValidUtil.required, ValidUtil.maxLength(17)],
    frstRgsrDttm: [ValidUtil.required, ValidUtil.maxLength(14)],
    lastChprId: [ValidUtil.required, ValidUtil.maxLength(17)],
    lastChgDttm: [ValidUtil.required, ValidUtil.maxLength(14)]
  };

  public searchHsCdValid = {
    hsCd:         ValidUtil.maxLength(18),
    hsAplyStrtDt: [ValidUtil.maxLength(10), ValidUtil.isDate],
    hsAplyEndDt:  [ValidUtil.maxLength(10), ValidUtil.isDate],
    hsClsfCd:     ValidUtil.maxLength(2),
    hsDesc:       ValidUtil.maxLength(512)
  };
}
