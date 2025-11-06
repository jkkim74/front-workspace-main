import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class ComPtmtPartsInVo extends DefaultVo {

  // public ntarSrno: number;
  public partRecvId;
  public partsId;
  public partsNm;
  public agncyId;
  public agncyNm;
  public mchnGrpNm;
  public purchsQty;
  public purchsAmt;
  public purchsUnitAmt;
  public partsQty;
  public partsAmt;
  public purchsYmd;
  
  public inOut;

  public chkSel: boolean;
  public partsSpec: string;
  public mchnFormAlias: string;
  public mchnGrpAlias: string;
  public crryPartsQty: number;
  public partsUnitAmt: number;
  public crryPartsAmt: number;
  public delYn: string;
  public manAddYn: string;
  public inventory: number;
  public purchsQtySum: number;
  public purchsAmtSum: number;
  public reprQtySum: number;
  public purchsUnitAmtLast: number;
  public inventYn: string;
  public rentlOffCd: string;
  public frstChk: string;

  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstRgsrDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;


  constructor(){
    super();

    this.chkSel = false;
    this.partRecvId = 0;
    this.partsId = '';
    this.agncyId = 1;
    this.partsNm = '';
    this.agncyNm = '';
    this.mchnGrpNm = '';
    this.partsQty = 0; // 재고량
    this.partsAmt = 0; // 재고금액
    this.purchsQty = 0;
    this.purchsAmt = 0;
    this.purchsUnitAmt = 0;
    this.purchsYmd = '';
    this.rentlOffCd ='';
    
    this.partsSpec = '';
    this.mchnFormAlias = '';
    this.mchnGrpAlias = '';
    this.crryPartsQty = 0;
    this.partsUnitAmt = 0;
    this.crryPartsAmt = 0;
    this.delYn = '';
    this.manAddYn = '';
    this.inventory = 0;
    this.purchsQtySum = 0;
    this.purchsAmtSum = 0;
    this.reprQtySum = 0;
    this.purchsUnitAmtLast = 0;
    this.inOut = '';

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.inOut = '';
    this.inventYn = 'Y'
    this.chkSel = false;
    this.frstChk = 'on';
  }

  public searchValid = {
    partsNm: ValidUtil.maxLength(300),
    inOut: ValidUtil.maxLength(300),
  };

  public inputValid = {
    partsId: [ValidUtil.required, ValidUtil.maxLength(300)],
    purchsYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    purchsQty: [ValidUtil.required, ValidUtil.maxLength(300)],
    purchsAmt: [ValidUtil.required, ValidUtil.maxLength(300)],
    agncyId: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnPlace: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnSttCd: [ValidUtil.required, ValidUtil.maxLength(300)],
  };
}
