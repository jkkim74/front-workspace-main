import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class SchdlVo extends DefaultVo {

  public schdlId: string;
  public title: string;
  public startDt: string;
  public endDt: string;
  public schdlDetl: string;

  constructor(){
    super();

    this.schdlId = '';
    this.title = '';
    this.startDt = '';
    this.endDt = '';
    this.schdlDetl = '';
  }

  public inputValid = {
    schdlId: [ValidUtil.required],
    title: [ValidUtil.required],
    startDt: [ValidUtil.required]
  };
}
