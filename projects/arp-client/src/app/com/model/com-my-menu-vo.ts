import { DefaultVo } from 'cmm-lib';
import { ComMyMenuPathVo } from './com-my-menu-path-vo';

/**
 * Mon menu
 * !==My Menu==!
 *
 * Jeong SeungJin
 */
export class ComMyMenuVo extends DefaultVo {

  /** Numéro de série du menu !==메뉴일련번호==! */
  public menuSrno:number;
  /** ID utilisateur !==사용자ID==! */
  public userId:string;
  /** Nom du menu !==메뉴명==! */
  public menuNm:string;
  /** Code de classification de l'application !==응용분류코드==! */
  public appClsfCd:string;
  /** Code de classification d'entreprise !==업무분류코드==! */
  public bsopClsfCd:string;
  /** URL d'accès !== 접근URL ==! */
  public acesUrl:string;
  /** Suppression ON !== 삭제여부 ==! */
  public delYn:string;
  /** ID du premier enregistrant  !== 최초등록자ID ==! */
  public frstRegstId:string;
  /** Date et heure de premier enregistrement !== 최초등록일시 ==! */
  public frstRgsrDttm:string;
  /** ID du modificateur final !== 최종변경자ID ==! */
  public lastChprId:string;
  /** Date et heure de modification finale !== 최종변경일시 ==! */
  public lastChgDttm:string;

  /** Liste des chemins de menus !== 메뉴경로목록 ==! */
  public menuPathList: Array<ComMyMenuPathVo>;

  constructor(){
    super();

    this.menuSrno = 0;
    this.userId = '';
    this.menuNm = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.acesUrl = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.menuPathList = new Array<ComMyMenuPathVo>();
  }
}
