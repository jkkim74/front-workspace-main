import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotPtmtPartsOutToursVo extends DefaultVo {

  // public ntarSrno: number;
  public partRecvId;
  public partsPurchsSeq;
  public partsId;
  public partsNm;
  public agncyId;
  public agncyNm;
  public mchnGrpNm;
  public mchnDtlNm;
  public purchsQty;
  public purchsUnitAmt;
  public purchsAmt;
  public partsQty;
  public partsUnitAmt;
  public partsAmt;
  public purchsYmd;
  public reprRcptId;
  public mchnId;
  public reprYmd;
  public defectNm;
  public reprRp;
  public reprCntnts;
  public freeAmt;
  public paidAmt;
  public comments;
  public delYn;
  public brthYmd: string;
  public userNm: string;
  public phoneMobileNumber: string;
  public gndrCd: string;
  public mobileNumber: string;
  public phoneNumber: string;

  public partsSpec: string;
  public mchnFormAlias: string;
  public mchnGrpAlias: string;
  public mchnCmpny: string;
  public crryPartsQty: number;
  public crryPartsAmt: number;
  public manAddYn: string;
  public inventory: number;
  public purchsQtySum: number;
  public purchsAmtSum: number;
  public reprQtySum: number;
  public purchsUnitAmtLast: number;
  public inOut: string;
  public rentlOffCd: string;

  public searchId: string;
  public searchId2: string;
  public wpart:string;

  public reprPartsId;
  public reprQty;
  public reprAmt;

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

    this.partRecvId = 0;
    this.partsPurchsSeq = 0;
    this.partsId = '';
    this.agncyId = 0;
    this.partsNm = '';
    this.mchnFormAlias = '';
    this.mchnGrpAlias = '';
    this.crryPartsQty = 0;
    this.partsUnitAmt = 0;
    this.crryPartsAmt = 0;
    this.agncyNm = '';
    this.mchnGrpNm = '';
    this.mchnDtlNm = '';
    this.partsSpec = '';
    this.partsQty = 0; // 재고량
    this.partsAmt = 0; // 재고금액
    this.partsUnitAmt = 0; // 재고금액
    this.purchsQty = 0; 
    this.purchsUnitAmt = 0;
    this.purchsAmt = 0; 
    this.purchsYmd = '';
    this.manAddYn = '';
    this.inventory = 0;
    this.purchsQtySum = 0;
    this.purchsAmtSum = 0;
    this.reprQtySum = 0;
    this.purchsUnitAmtLast = 0;
    this.inOut = '';
    this.mchnCmpny = '';
    this.rentlOffCd = '';

    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';

    this.reprRcptId = 0;
    this.mchnId = 0;
    this.reprYmd = '';
    this.defectNm = '';
    this.reprRp = '';
    this.reprCntnts = '';
    this.freeAmt = 0;
    this.paidAmt = 0;
    this.comments = '';
    this.delYn = '';
    this.brthYmd = '';
    this.userNm = '';
    this.phoneMobileNumber = '';
    this.gndrCd = '';
    this.mobileNumber = '';
    this.phoneNumber ='';

    this.reprPartsId = 0;
    this.reprQty = 0;
    this.reprAmt = 0;

    this.searchId = '';

    this.searchId2 = '';
    this.wpart = 'TOUR000';
    
  }

  public searchValid = {
    partsNm: ValidUtil.maxLength(300),
    partsSpec: ValidUtil.maxLength(300),
    mchnFormAlias: ValidUtil.maxLength(300),
    mchnGrpAlias: ValidUtil.maxLength(300),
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
