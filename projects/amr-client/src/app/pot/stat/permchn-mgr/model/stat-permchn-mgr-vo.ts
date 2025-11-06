import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { Timestamp } from 'rxjs';
import internal from 'stream';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class StatPermchnMgrVo extends DefaultVo {

  public rentlOffCd: string;
  public workNm : string;
  public amdNm : string;
  public mchnGrpNm : string;
  public mchnId : number;
  public rentlPerd : number;
  public rcptSeq : number;
  public useYn : string;
  public delYn : string;




  constructor() {
    super();
    this.rentlOffCd = "";
    this.workNm = "";
    this.amdNm = "";
    this.mchnGrpNm = "";
    this.mchnId = 0;
    this.rentlPerd = 0;
    this.rcptSeq = 0;
    this.useYn = "N"
    this.delYn = "N"
  }

  public searchValid = {

  };

  public inputValid = {

  };
}
