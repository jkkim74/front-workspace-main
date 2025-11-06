import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * My Menu Vo
 *
 * Jeong SeungJin
 */
export class PotMymenuVo  extends DefaultVo{
  /** 사용자ID */
  public userId: string;
  /** 메뉴일련번호 */
  public menuSrno: number;
  /** 응용분류코드 */
  public appClsfCd: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 상위메뉴일련번호 */
  public uprMenuSrno: string;
  /** 메뉴명 */
  public menuNm: string;
  /** 메뉴설명 */
  public menuDesc: string;
  /** 메뉴순서 */
  public menuIndcOrdr: number;
  /** 나의메뉴여부 */
  public myMenuYn: string;

  constructor(){
    super();
    this.userId = '';
    this.menuSrno = 0;
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.menuNm = '';
    this.menuDesc = '';
    this.menuIndcOrdr = 0;
    this.myMenuYn = 'N';
  }

  public searchValid = {

  };
}
