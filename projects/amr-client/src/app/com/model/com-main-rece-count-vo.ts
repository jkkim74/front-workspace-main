import { DefaultVo } from 'cmm-lib';

/**
 * Nombre de listes d'écran principal
 * !==메인화면 목록 카운트==!
 *
 * Jeong SeungJin
 */
export class ComMainReceCountVo extends DefaultVo {

  /** ID utilisateur !==사용자ID==! */
  public key: string;
  public sumVal: number;
  public countVal: number;
  public rentlOffCd: string;
  public dateType: string;

  constructor(){
    super();
    this.key = '';
    this.sumVal = 0;
    this.countVal = 0;
    this.rentlOffCd = '';
    this.dateType = 'DBRS0003';
  }

  public searchValid = {
  };

  public inputValid = {
  };
}
