import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotSymtGsnVo extends DefaultVo {

  /** 채번코드(조회) */
  public searGsnCd: string;
  /** 업무분류코드(조회) */
  public searBsopClsfCd: string;
  /** 채번명(조회) */
  public searGsnNm: string;
  /** 채번설명내용(조회)=! */
  public searGsnDescCn: string;
  /** 채번코드 */
  public gsnCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 채번명 */
  public gsnNm: string;
  /** 일련번호길이 */
  public srnoLen: number;
  /** 채번체계내용 */
  public srnoSytmCn: string;
  /** 채번설명내용 */
  public gsnDescCn: string;
  /** 사용여부 */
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

  constructor(){
    super();

    this.searGsnCd = '';
    this.searBsopClsfCd = '';
    this.searGsnNm = '';
    this.searGsnDescCn = '';
    this.gsnCd = '';
    this.bsopClsfCd = '';
    this.gsnNm = '';
    this.srnoLen = 0;
    this.srnoSytmCn = '';
    this.gsnDescCn = '';
    this.useYn = '';
    this.delYn = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';
  }

  public searchValid = {
    searAppClsfCd : ValidUtil.required,
    searGsnCd: ValidUtil.maxLength(6),
    searGsnNm: ValidUtil.maxLength(150),
    searGsnDescCn: ValidUtil.maxLength(4000)
  };

  public registerValid = {
    appClsfCd:  [ValidUtil.required],
    bsopClsfCd:  [ValidUtil.required, ValidUtil.minLength(3), ValidUtil.maxLength(3)],
    gsnNm:  [ValidUtil.required, ValidUtil.maxLength(150)],
    srnoLen: [ValidUtil.required, ValidUtil.maxLength(11), ValidUtil.isNumber],
    srnoSytmCn: [ValidUtil.maxLength(750)],
    gsnDescCn: [ValidUtil.maxLength(4000)],
    useYn: [ValidUtil.minLength(1), ValidUtil.maxLength(1)]
  };
}
