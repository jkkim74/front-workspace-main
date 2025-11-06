import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ComSymtHoildayVo extends DefaultVo {

  public holiYmd: String;
  public holiDay: String;
  public holiNm: String;
  public holiTypeCd: String;
  public holiCmmt: String;
  public searchY: String;

  constructor(){
    super();
    this.holiYmd="";
    this.holiDay="";
    this.holiNm="";
    this.holiTypeCd="";
    this.holiCmmt="";
    this.searchY="";
  }

  public searchValid = {
    searchY : ValidUtil.maxLength(6),
  };

  public inputValid = {
  
  };
}
