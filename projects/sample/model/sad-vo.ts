import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { ItemVo } from './item-vo';

export class SadVo extends DefaultVo {

  /** 참조 번호 */
  public refNo: string;
  /** 신고유형 */
  public dclrTpCd: string;
  /** 신고세관 */
  public dclrOfcCd: string;
  /** 신청일자 */
  public dclrDt: string;

  /** 통관계획 */
  public planCd: string;
  /** SAD 신고서 유형 */
  public sadTpCd: string;
  /** 아이템개수 */
  public itemCnt: number;
  /** 포장개수 */
  public pkgCnt: number;
  /** 컨테이너여부 */
  public containerYn: string;
  /** 총중량 */
  public grossWgt: number;
  /** 순중량 */
  public netWgt: number;

  /** 운송국가 */
  public consigCntyCd: string;
  /** 수출국가 */
  public expCntyCd: string;
  /** 무역거래 국가 */
  public tradeCntyCd: string;
  /** 목적지국가 */
  public destCntyCd: string;
  /** 목적지 지역코드 */
  public destRegnCd: string;

  /** 수출자 사업자등록번호 */
  public expBizNo: string;
  /** 수출자 업체명 */
  public expBizNm: string;
  /** 수출자 주소 */
  public expBizAddr: string;
  /** 수입자 사업자등록번호 */
  public impBizNo: string;
  /** 수입자 업체명 */
  public impBizNm: string;
  /** 수입자 주소 */
  public impBizAddr: string;

  /** 납세자 사업자등록번호 */
  public payerBizNo: string;
  /** 납세자 업체명 */
  public payerBizNm: string;
  /** 납세자 주소 */
  public payerBizAddr: string;
  /** 납세자 전화번호 */
  public payerTelNo: string;
  /** 납세자 이메일 */
  public payerEmail: string;

  /** 신고인 부호 */
  public declarantNo: string;
  /** 신고인 업체명 */
  public declarantBizNm: string;
  /** 신고인 주소 */
  public declarantBizAddr: string;

  /** 인도조건 */
  public deliveryCondCd: string;
  /** 인도장소 */
  public deliveryPlaceCd: string;
  /** 인보이스 번호 */
  public invoiceNo: string;
  /** 인보이스 일자 */
  public invoiceDt: string;
  /** 인보이스총액 */
  public invoiceTamt: number;
  /** 인보이스총액 통화단위 */
  public invoiceTamtUnit: string;
  /** 환율 */
  public exchangeRate: number;
  /** 지불방법 */
  public payMethodCd: string;
  /** 선용/선납 계좌번호 */
  public payAcountNo: string;
  /** 지불은행 */
  public payBankCd: string;
  /** 지불은행지점코드 */
  public payBankBranchCd: string;
  /** 지불은행계좌번호 */
  public payBankAcountNo: string;
  /** 담보분류유형 */
  public securityTpCd: string;
  /** 담보계좌번호 */
  public securityAcountNo: string;
  /** 거래종류1 */
  public trans1Cd: string;
  /** 거래종류2 */
  public trans2Cd: string;
  /** 운임 */
  public freightAmt: number;
  /** 운임통화단위 */
  public freightAmtUnit: string;
  /** 보험료 */
  public insurAmt: number;
  /** 보험료통화단위 */
  public insureAmtUnit: string;
  /** 기타요금 */
  public otherAmt: number;
  /** 기타요금통화단위 */
  public otherAmtUnit: string;
  /** 공제요금 */
  public deductAmt: number;
  /** 공제요금통화단위 */
  public deductAmtUnit: string;
  /** 과세기준합계금액 */
  public custumsTamt: number;
  /** 자가관세평가 */
  public selfAssess: string;

  /** 운송수단 */
  public transModCd: string;
  /** 운송수단 식별번호 */
  public transId: string;
  /** 운송수단 국적 */
  public transCntyCd: string;
  /** 선박명 */
  public vesselNm: string;
  /** 화물관리번호 */
  public crn: string;
  /** B/L 번호 */
  public blNo: string;
  /** 도착일자 */
  public arrivalDt: string;
  /** 분할통관여부 */
  public blPartialYn: string;
  /** 선적장소 */
  public shipPlace: string;
  /** 컨테이너 개수 */
  public containerCnt: number;
  /** 하역장소 */
  public dischargePlace: string;
  /** 하역일자 */
  public dischargeDt: string;
  /** 반입/반출 사무소 */
  public entryExitOffice: string;
  /** 물품장치장소 */
  public goodLocation: string;
  /** 보세구역부호 */
  public warehouse: string;
  /** 이전 보세구역부호 */
  public preWarehouse: string;
  /** 기간(일수) */
  public periodCnt: number;

  /** 삭제여부 */
  public delYn: string;
  /** 등록일시 */
  public frstRegistPnttm: string;
  /** 등록자 */
  public frstRegisterId: string;
  /** 변경일시 */
  public lastUpdtPnttm: string;
  /** 변경자 */
  public lastUpdusrId: string;

  /** 품목목록 */
  public itemList: Array<ItemVo> = new Array<ItemVo>();

  constructor(){
    super();

    this.refNo = '';
    this.dclrTpCd = '';
    this.dclrOfcCd = '';
    this.dclrDt = '';

    this.planCd = '';
    this.sadTpCd = '';
    this.itemCnt = 0;
    this.pkgCnt = 0;
    this.containerYn = '';
    this.grossWgt = 0;
    this.netWgt = 0;

    this.consigCntyCd = '';
    this.expCntyCd = '';
    this.tradeCntyCd = '';
    this.destCntyCd = '';
    this.destRegnCd = '';

    this.expBizNo = '';
    this.expBizNm = '';
    this.expBizAddr = '';
    this.impBizNo = '';
    this.impBizNm = '';
    this.impBizAddr = '';

    this.payerBizNo = '';
    this.payerBizNm = '';
    this.payerBizAddr = '';
    this.payerTelNo = '';
    this.payerEmail = '';
    this.declarantNo = '';
    this.declarantBizNm = '';
    this.declarantBizAddr = '';

    this.deliveryCondCd = '';
    this.deliveryPlaceCd = '';
    this.invoiceNo = '';
    this.invoiceDt = '';
    this.invoiceTamt = 0;
    this.invoiceTamtUnit = '';
    this.exchangeRate = 0;
    this.payMethodCd = '';
    this.payAcountNo = '';
    this.payBankCd = '';
    this.payBankBranchCd = '';
    this.payBankAcountNo = '';
    this.securityTpCd = '';
    this.securityAcountNo = '';
    this.trans1Cd = '';
    this.trans2Cd = '';
    this.freightAmt = 0;
    this.freightAmtUnit = '';
    this.insurAmt = 0;
    this.insureAmtUnit = '';
    this.otherAmt = 0;
    this.otherAmtUnit = '';
    this.deductAmt = 0;
    this.deductAmtUnit = '';
    this.custumsTamt = 0;
    this.selfAssess = '';

    this.transModCd = '';
    this.transId = '';
    this.transCntyCd = '';
    this.vesselNm = '';
    this.crn = '';
    this.blNo = '';
    this.arrivalDt = '';
    this.blPartialYn = '';
    this.shipPlace = '';
    this.containerCnt = 0;
    this.dischargePlace = '';
    this.dischargeDt = '';
    this.entryExitOffice = '';
    this.goodLocation = '';
    this.warehouse = '';
    this.preWarehouse = '';
    this.periodCnt = 0;

    this.delYn = 'N';
    this.frstRegistPnttm = '';
    this.frstRegisterId = '';
    this.lastUpdtPnttm = '';
    this.lastUpdusrId = '';
  }

  public searchValid = {
    refNo: [ValidUtil.required, ValidUtil.minLength(18)]
  };

  public inputValid = {
    dclrDt: [ValidUtil.required, ValidUtil.isDate],
    expBizNo: ValidUtil.bizNumber,
    impBizNo: ValidUtil.bizNumber,
    payerBizNo: ValidUtil.bizNumber,
    payerTelNo: ValidUtil.isNumber,
    payerEmail: ValidUtil.email,
    invoiceDt: ValidUtil.isDate,
    arrivalDt: ValidUtil.isDate,
    dischargeDt: ValidUtil.isDate,
    delYn: ValidUtil.equalString('Y, N')
  };
}
