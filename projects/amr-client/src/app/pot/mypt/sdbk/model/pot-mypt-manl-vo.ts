import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * !==메뉴얼 조회 Vo==!
 */
export class PotMyptManlVo extends DefaultVo {

  /**	!==화면 ID==! */
  public scrnId: string;
  /** !== 화면명 ==! */
  public scrnNm: string;
  /** !==응용분류코드==! */
  public appClsfCd: string;
  /** !== 업무분류코드 ==! */
  public bsopClsfCd: string;
  /**	!==매뉴얼 ID==! */
  public manlFileId: string;
  /** !== 사용여부 ==! */
  public useYn: string;
  /**	!==삭제여부==! */
  public delYn: string;
  /** !==매뉴얼게시여부==! */
  public manlBltnYn: string;
  /** !== 최초등록자ID ==! */
  public frstRegstId: string;
  /** !== 최초등록일시 ==! */
  public frstRgsrDttm: string;
  /** !== 최종변경자ID ==! */
  public lastChprId: string;
  /** !== 최종변경일시 ==! */
  public lastChgDttm: string;
  /** !==메뉴얼 언어별 목록==! */
  public langList: Array<CmmLangVo>;
  /** !==파일 목록==! */
  public fileList: Array<any>;

  constructor() {
    super();

    this.scrnId = '';
    this.scrnNm = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.langCd = '';
    this.useYn = '';
    this.delYn = '';
    this.manlBltnYn = 'N';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.langList = new Array<CmmLangVo>();
    this.fileList = [];
  }

  public searchValid = {
    appClsfCd: ValidUtil.maxLength(17),
    scrnId: ValidUtil.maxLength(17),
    scrnNm: ValidUtil.maxLength(150)
  };

  public inputValid = {
    appClsfCd: ValidUtil.maxLength(17),
    scrnId: ValidUtil.maxLength(17),
    scrnNm: ValidUtil.maxLength(150),
    manlBltnYn: ValidUtil.maxLength(2)
  };
}
