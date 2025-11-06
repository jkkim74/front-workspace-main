import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComIttVo extends DefaultVo {
  /** 기관코드 */
  public ittCd: string;
  /** 기관명 */
  public ittNm: string;
  /** 기관구분코드 */
  public ittTpCd: string;
  /** 기관구분코드명 */
  public ittTpNm: string;
  /** 기관상세구분코드 */
  public ittDtlTpCd: string;
  /** 기관장명 */
  public hgovNm: string;
  /** 기관약어명 */
  public ittAbrtNm: string;
  /** 기관상태코드 */
  public ittSttsCd: string;
  /** 기관상태코드명 */
  public ittSttsNm: string;
  /** 대표전화번호 */
  public rprsTlphNo: string;
  /** 대표팩스번호 */
  public rprsFaxNo: string;
  /** 기관주소 */
  public ittAddr: string;
  /** 처리상태코드 */
  public prcsSttsCd: string;
  /** 처리상태코드명 */
  public prcsSttsNm: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시시작 */
  // public frstRgsrDttmFrom: string;
  /** 최초등록일시종료 */
  // public frstRgsrDttmTo: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시시작 */
  // public lastChgDttmFrom: string;
  /** 최종변경일시종료 */
  // public lastChgDttmTo: string;
  /** 최종변경일시 */
  public lastChgDttm: string;
  /** locale */
  public locale: string;

  constructor(){
    super();

    this.ittCd = '';
    this.ittTpNm = '';
    this.ittTpCd = '';
    this.ittNm = '';
    this.hgovNm = '';
    this.ittAbrtNm = '';
    this.ittSttsNm = '';
    this.ittSttsCd = '';
    this.rprsTlphNo = '';
    this.rprsFaxNo = '';
    this.ittAddr = '';
    this.prcsSttsNm = '';
    this.prcsSttsCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    // this.frstRgsrDttmFrom = '';
    // this.frstRgsrDttmTo = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    // this.lastChgDttmFrom = '';
    // this.lastChgDttmTo = '';
    this.lastChgDttm = '';
    this.locale = '';
    this.ittDtlTpCd = '';
  }

  public searchValid = {
    ittCd: ValidUtil.maxLength(5),
    ittTpCd: ValidUtil.maxLength(2),
    ittNm: ValidUtil.maxLength(70),
    hgovNm: ValidUtil.maxLength(70),
    ittAbrtNm: ValidUtil.maxLength(20),
    ittSttsCd: ValidUtil.maxLength(2),
    rprsTlphNo: ValidUtil.maxLength(50),
    rprsFaxNo: ValidUtil.maxLength(50),
    ittAddr: ValidUtil.maxLength(140),
    prcsSttsCd: ValidUtil.maxLength(2),
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };

  public inputValid = {
    ittCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    ittTpCd: ValidUtil.maxLength(2),
    ittNm: [ValidUtil.required, ValidUtil.maxLength(70)],
    hgovNm: ValidUtil.maxLength(70),
    ittAbrtNm: ValidUtil.maxLength(20),
    ittSttsCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    rprsTlphNo: [ValidUtil.required, ValidUtil.maxLength(50)],
    rprsFaxNo: ValidUtil.maxLength(50),
    ittAddr: [ValidUtil.required, ValidUtil.maxLength(140)],
    prcsSttsCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    delYn: ValidUtil.maxLength(1),
    frstRegstId: ValidUtil.maxLength(50),
    frstRgsrDttm: ValidUtil.maxLength(11),
    lastChprId: ValidUtil.maxLength(50),
    lastChgDttm: ValidUtil.maxLength(11)
  };
}
