import { DefaultVo } from 'cmm-lib';

export class ComServerDataVo extends DefaultVo {

  /** 형식 */
  public frmt: string;

  constructor(){
    super();

    this.frmt = '';
  }

}
