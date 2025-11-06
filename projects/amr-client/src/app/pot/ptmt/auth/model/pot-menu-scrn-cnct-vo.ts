import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 메뉴화면연결 Vo
 *
 * Jeong SeungJin
 */
export class PotMenuScrnCnctVo extends DefaultVo {

  /** 메뉴일련번호 */
  public menuSrno: number;
  /** 메뉴명 */
  public menuNm: string;
  /** 화면ID */
  public scrnId: string;
  /** 화면명 */
  public scrnNm: string;
  /** 삭제여부 */
  public delYn: string;
  

  constructor(){
    super();

    this.menuSrno = 0;
    this.menuNm = '';
    this.scrnId = '';
    this.scrnNm = '';
    this.delYn = '';
  }

  public inputValid = {
    menuSrno: ['L_MENU', ValidUtil.required],
    scrnId: ['L_SCRN', ValidUtil.required]
  };
}
