import { DefaultVo } from './DefaultVo';

export class CmmSrnoGsnVo extends DefaultVo {

  /** Code de numerotation !==채번코드==! */
  public gsnCd: string;
  /**  Code de type de travail !==응용분류코드==! */
  public appClsfCd: string;
  /**  Code de type de travail !==업무분류코드==! */
  public bsopClsfCd: string;
  /**  Nom de la numerotation !==채번명 */
  public gsnNm: string;
  /**  Longueur du n° de série !==일련번호길이==! */
  public srnoLen: number;
  /**  Contenu du système de numérotation !==채번체계내용==! */
  public srnoSytmCn: string;
  /**  Description de numérotation !==채번설명내용==! */
  public gsnDescCn: string;
  /**  Utilisé (O/N) !==사용여부==! */
  public useYn: string;

  constructor(){
    super();

    this.gsnCd = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.gsnNm = '';
    this.srnoLen = 0;
    this.srnoSytmCn = '';
    this.gsnDescCn = '';
    this.useYn = '';
  }
}
