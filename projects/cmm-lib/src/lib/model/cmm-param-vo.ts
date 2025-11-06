import { DefaultVo } from './DefaultVo';

export class CmmParamVo extends DefaultVo {
  public prmtId: string;
  public aplyStrtDt: string;
  public aplyEndDt: string;
  public bsopClsfCd: string;
  public prmtNm: string;
  public prmtValCn: string;
  public prmtDesc: string;
  public delYn: string;
  public frst_regst_id: string;
  public frst_rgsr_dttm: string;
  public last_chpr_id: string;
  public last_chg_dttm: string;

  constructor(){
    super();

    this.prmtId = '';
    this.aplyStrtDt = '';
    this.aplyEndDt = '';
    this.bsopClsfCd = '';
    this.prmtNm = '';
    this.prmtValCn = '';
    this.prmtDesc = '';
    this.delYn = '';
    this.frst_regst_id = '';
    this.frst_rgsr_dttm = '';
    this.last_chpr_id = '';
    this.last_chg_dttm = '';
  }
}
