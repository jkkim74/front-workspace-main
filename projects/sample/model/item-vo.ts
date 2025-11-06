import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { ModelVo } from './model-vo';

export class ItemVo extends DefaultVo {

  /** 그리드 선택 */
  public chkSel: boolean;
  /** 아이템 번호 */
  public itemNo: string;
  /** 품목코드 */
  public commodityCd: string;
  /** 원산지 */
  public originCd: string;
  /** CPC */
  public cpc: number;
  /** 과세기준가격 */
  public txPrcAmt: number;

  /** 품목코드(국내표준) */
  public commodityNat: string;
  // public commodityNat1: string;
  /** 품목코드(국내표준) */
  // public commodityNat2: string;
  /** 품목코드(국내표준) */
  // public commodityNat3: string;
  /** Mark and Numbers1 */
  public markNumber1: string;
  /** Mark and Numbers2 */
  public markNumber2: string;
  /** Mark and Numbers N/U(신품중고물품코드) */
  public markNumberNu: string;
  /** 세관절차코드(EPC) */
  public epcCd: string;
  /** 세관절차코드(APC) */
  public apcCd: string;
  /** 브랜드명 */
  public brandNm: string;
  /** 특혜코드 */
  public preferCd: string;
  /** 가격결정방법 */
  public valMethodCd: string;

  /** 이전절차 SAD 번호 */
  public preSadNo: string;
  /** 이전절차 SAD 일자 */
  public preSadDt: string;
  /** 이전절차 SAD 아이템번호 */
  public preSadItemNo: string;
  /** 항목분할여부 */
  public partialItemYn: string;
  /** 관세기준 */
  public baseDuty: string;
  /** 수량 */
  public quantity: number;
  /** 측정 단위 */
  public measureUnit: string;
  /** 총중량 */
  public grossWeight: number;
  /** 순중량 */
  public netWeight: number;
  /** 포장개수 */
  public pkgCnt: number;
  /** 포장단위 */
  public pkgUnit: string;
  /** 과세기준가격(XAF) */
  public customXaf: number;
  /** 과세기준가격(USD) */
  public customUsd: number;
  /** 자동차여부 */
  public vehicleYn: string;
  /** 샤시번호 */
  public chassisNo: string;
  /** 자동차 브랜드 */
  public vehicleBrand: string;
  /** 색상 */
  public vehicleColor: string;
  /** 자동차 모델 */
  public vehicleModel: string;
  /** 첫 운행일자 */
  public firstEntryDt: string;
  /** 좌석 수 */
  public placeCnt: number;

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

  /** 모델규격목록 */
  public modelList: Array<ModelVo> = new Array<ModelVo>();

  constructor(){
    super();

    this.chkSel = false;
    this.itemNo = '';
    this.commodityCd = '';
    this.originCd = '';
    this.cpc = 0;
    this.txPrcAmt = 0;

    this.commodityNat = '';
    // this.commodityNat1 = '';
    // this.commodityNat2 = '';
    // this.commodityNat3 = '';
    this.markNumber1 = '';
    this.markNumber2 = '';
    this.markNumberNu = '';
    this.epcCd = '';
    this.apcCd = '';
    this.brandNm = '';
    this.preferCd = '';
    this.valMethodCd = '';

    this.preSadNo = '';
    this.preSadDt = '';
    this.preSadItemNo = '';
    this.partialItemYn = 'Y';
    this.baseDuty = '';
    this.quantity = 0;
    this.measureUnit = '';
    this.grossWeight = 0;
    this.netWeight = 0;
    this.pkgCnt = 0;
    this.pkgUnit = '';
    this.customXaf = 0;
    this.customUsd = 0;
    this.vehicleYn = '';
    this.chassisNo = '';
    this.vehicleBrand = '';
    this.vehicleColor = '';
    this.vehicleModel = '';
    this.firstEntryDt = '';
    this.placeCnt = 0;

    this.delYn = 'N';
    this.frstRegistPnttm = '';
    this.frstRegisterId = '';
    this.lastUpdtPnttm = '';
    this.lastUpdusrId = '';
  }

  public inputValid = {
    itemNo : [ValidUtil.required, ValidUtil.isNumber],
    commodityCd: [ValidUtil.required],
    originCd: ValidUtil.equalLength(2),
    delYn: ValidUtil.equalString('Y, N')
  };
}
