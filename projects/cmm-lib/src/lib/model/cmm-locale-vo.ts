import { DefaultVo } from './DefaultVo';

export class CmmLocaleVo extends DefaultVo {
  /** inputCds */
  public locale: string;

  constructor(){
    super();

    this.locale = '';
  }
}
