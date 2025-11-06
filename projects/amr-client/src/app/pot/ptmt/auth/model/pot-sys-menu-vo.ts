import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 시스템메뉴 Vo
 *
 * Jeong SeungJin
 */
export class PotSysMenuVo extends DefaultVo {

  /** 메뉴일련번호 */
  public menuSrno: number;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 상위메뉴일련번호 */
  public uprMenuSrno: number;
  /** 상위메뉴명 */
  public uprMenuNm: string;
  /** 메뉴아이콘명 */
  public menuIconNm: string;
  /** 메뉴명 */
  public menuNm: string;
  /** 메뉴설명 */
  public menuDesc: string;
  /** 메뉴표시순서 */
  public menuIndcOrdr: number;
  /** 최상위메뉴여부 */
  public hsrkMenuYn: string;
  /** 메뉴공개여부 */
  public oppbMenuYn: string;
  /** 사용여부 */
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 등록일시 */
  public frstRgsrDttm: string;
  /** 등록자 */
  public frstRegstId: string;
  /**	변경일시 */
  public lastChgDttm: string;
  /** 변경자 */
  public lastChprId: string;

  public acesUrl: string;
  
  /** 언어목록 */
  public langList: Array<CmmLangVo>;

  constructor(){
    super();
    this.menuSrno = 0;
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.uprMenuSrno = 0;
    this.uprMenuNm = '';
    this.menuIconNm = '';
    this.menuNm = '';
    this.menuDesc = '';
    this.menuIndcOrdr = 0;
    this.hsrkMenuYn = '';
    this.oppbMenuYn = '';
    this.useYn = '';
    this.delYn = '';
    
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';
    this.acesUrl = '';

    this.langList = new Array<CmmLangVo>();
  }

  public searchValid = {
    appClsfCd: ValidUtil.maxLength(3),
    bsopClsfCd: ValidUtil.maxLength(3),
    menuDesc: ValidUtil.maxLength(750),
    menuNm: ValidUtil.maxLength(350)
  };

  public insertValid = {
    appClsfCd: [ValidUtil.maxLength(3)],
    bsopClsfCd: [ValidUtil.maxLength(3)],
    ctxtPathNm: [ValidUtil.maxLength(200)],
    uprMenuSrno : [ValidUtil.maxLength(6)],
    menuIconNm: [ValidUtil.maxLength(20)],
    menuDesc: [ValidUtil.maxLength(750)],
    menuIndcOrdr: [ValidUtil.required, ValidUtil.maxLength(10), ValidUtil.isNumber],
    hsrkMenuYn: [ValidUtil.required, ValidUtil.maxLength(1)]
  };

  public searchMenuValid = {
    appClsfCd:[ValidUtil.required, ValidUtil.minLength(3), ValidUtil.maxLength(3)]
  };
}
