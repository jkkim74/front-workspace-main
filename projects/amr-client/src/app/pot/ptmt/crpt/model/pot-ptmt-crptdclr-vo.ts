import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { CmmUploadInf } from 'cmm-lib';

/**
 * Signalement de cas d'irrégularité
 * !==부패신고, 밀수신고 Vo==!
 */
export class PotPtmtCrptDclrVo extends DefaultVo {

  public crptDclrSrno: number;
  public ittCd: string;
  public crptDclrTpCd: string;
  public crptDclrTtleVal: string;
  public crptDclrCn: string;
  public inforNmVal: string;
  public inforEmlVal: string;
  public inforTlphNoVal: string;
  public acapDttm: string;
  public crptDclrPrcsCn: string;
  public anpnId: string;
  public answDttm: string;
  public crptDclrPrcsSttsCd: string;
  public crptDclrSaveTpCd: string;
  public atchFileId: string;
  public delYn: string;
  
  public resultNm: string;
  public fileList: CmmUploadInf[];

  public acapDttmFrom: string;
  public acapDttmTo: string;

  constructor() {
    super();

    this.crptDclrSrno = 0;
    this.ittCd = '';
    this.crptDclrTpCd = '';
    this.crptDclrTtleVal = '';
    this.crptDclrCn = '';
    this.inforNmVal = '';
    this.inforEmlVal = '';
    this.inforTlphNoVal = '';
    this.acapDttm = '';
    this.crptDclrPrcsCn = '';
    this.anpnId = '';
    this.answDttm = '';
    this.crptDclrPrcsSttsCd = '';
    this.crptDclrSaveTpCd = '';
    this.atchFileId = '';
    this.delYn = '';

    this.resultNm = '';
    this.fileList = [];

    this.acapDttmFrom = '';
    this.acapDttmTo = '';
  }

  public registerValid = {
    crptDclrPrcsCn: [ValidUtil.required],
    crptDclrPrcsSttsCd: [ValidUtil.required, ValidUtil.maxLength(3)]
  };
}
