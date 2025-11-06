import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 시스템화면 Vo
 *
 * Jeong SeungJin
 */
export class PotSysScrnVo extends DefaultVo {

  /** 화면ID */
  public scrnId: string;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 문서화면ID */
  public docScrnId: string;
  /** 화면명 */
  public scrnNm: string;
  /** 실제화면명 */
  public scrnOrgNm: string;
  /** 화면설명 */
  public scrnDesc: string;
  /** 접근URL */
  public acesUrl: string;
  /** 접근파라미터명 */
  public acesPrmtNm: string;
  /** 접근서버URL */
  public acesSvrUrl: string;
  /** 화면등급코드 */
  public scrnGdCd: string;
  /** 매뉴얼게시여부 */
  public manlBltnYn: string;
  /** 사용여부 */
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 등록일시 */
  public frstRgsrDttm: string;
  /** 등록자 */
  public frstRegstId: string;
  /** 변경일시 */
  public lastChgDttm: string;
  /** 변경자 */
  public lastChprId: string;
  /** 셀 선택 */
  public chkSel: boolean;

  constructor() {
    super();
    this.scrnId = '';
    this.bsopClsfCd = '';
    this.appClsfCd = '';
    this.docScrnId = '';
    this.scrnNm = '';
    this.scrnDesc = '';
    this.acesUrl = '';
    this.acesPrmtNm = '';
    this.acesSvrUrl = '';
    this.scrnGdCd = '';
    this.manlBltnYn = '';
    this.useYn = '';
    this.delYn = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';
    this.chkSel = false;
  }

  public searchValid = {
    scrnGdCd: ValidUtil.maxLength(2),
    scrnId: ValidUtil.maxLength(17),
    scrnNm: ValidUtil.maxLength(150),
    scrnDesc: ValidUtil.maxLength(4000)
  };

  public inputValid = {
    docScrnId: [ ValidUtil.required, ValidUtil.byteMax(22) ],
    scrnNm: [ ValidUtil.required ],
    bsopClsfCd: [ ValidUtil.required ],
    appClsfCd: [ ValidUtil.required ],
    scrnDesc:  ValidUtil.byteMax(4000),
    acesUrl:  [ ValidUtil.required, ValidUtil.byteMax(512) ],
    acesSvrUrl: [ ValidUtil.required, ValidUtil.byteMax(512) ],
    acesPrmtNm:  ValidUtil.byteMax(512),
    scrnGdCd:  ValidUtil.maxLength(2)
  };
}
