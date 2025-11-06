import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotMsglblLblVo extends DefaultVo {

  /** 라벨 아이디(조회)*/
  public searLblId: string;
  /** 라벨 명(조회)*/
  public searLblNm: string;
  /** 업무구분코드(조회)*/
  public searBsopClsfCd: string;
  /** 라벨구분코드(조회)*/
  public searLblTpcd: string;
  /** 라벨 아이디*/
  public lblId: string;
  /** 라벨 아이디(원본)*/
  public orgLblId: string;
  /** 라벨 명*/
  public lblNm: string;
  /** 업무구분코드*/
  public bsopClsfCd: string;
  /** 라벨구분코드*/
  public lblTpcd: string;
  /** 사용여부*/
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;

  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();

    this.searLblId = '';
    this.searLblNm = '';
    this.searBsopClsfCd = '';
    this.searLblTpcd = '';
    this.lblId = '';
    this.orgLblId = '';
    this.langCd = '';
    this.lblNm = '';
    this.bsopClsfCd = '';
    this.lblTpcd = '';
    this.useYn = '';
    this.delYn = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    searLblId: ValidUtil.maxLength(30),
    searLblNm: ValidUtil.maxLength(500)
  };

  public registerValid = {
    lblId: [ValidUtil.required,  ValidUtil.minLength(3),  ValidUtil.maxLength(30)],
    bsopClsfCd: [ValidUtil.required],
    lblTpcd: [ValidUtil.required],
    useYn: [ValidUtil.required]
  };
}
