import { DefaultVo } from 'cmm-lib';

/**
 * Nombre de listes d'écran principal
 * !==메인화면 목록 카운트==!
 *
 * Jeong SeungJin
 */
export class ComMainDashboardVo extends DefaultVo {

  /** ID utilisateur !==사용자ID==! */
  public mchnStsCd: string;
  public mchnStsCdCount: number;
  public rentlOffCd: string;

  constructor(){
    super();

    this.mchnStsCd = '';
    this.mchnStsCdCount = 0;
    this.rentlOffCd = '';
  }

  public searchValid = {
  };

  public inputValid = {
  };
}
