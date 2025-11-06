import { DefaultVo } from 'cmm-lib';

/**
 * MyMenu Path
 * !==My Menu==!
 *
 * Jeong SeungJin
 */
export class ComMyMenuPathVo {

  /** Numéro de série du menu !==메뉴일련번호==! */
  public menuSrno:number;
  /** Nom du menu !==메뉴명==! */
  public menuNm:string;
  /** URL d'accès !== 접근URL ==! */
  public acesUrl:string;
  /** code de langue !== 언어코드 ==! */
  public langCd:string;

  constructor(){
    this.menuSrno = 0;
    this.menuNm = '';
    this.acesUrl = '';
    this.langCd = '';
  }
}
