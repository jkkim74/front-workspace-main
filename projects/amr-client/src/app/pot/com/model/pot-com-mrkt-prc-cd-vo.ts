import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
  시장가격코드관리 Vo
 */
export class PotComMrktPrcCdVo extends DefaultVo {

  /** 시장가격코드 */
  public mrktPrcCd: string;
  /** 시장가격적용시작일자 */
  public mrktPrcAplyStrtDt: string;
  /** 시장가격적용종료일자 */
  public mrktPrcAplyEndDt: string;
  /** 시장가격명 */
  public mrktPrcNm: string;
  /** 수입총중량단위가격 */
  public impGswgUtPrc: string;
  /** 수입총중량통화코드 */
  public impGswgCurrCd: string;
  /** 수입순중량단위가격 */
  public impNtwgUtPrc: string;
  /** 수입순중량통화코드 */
  public impNtwgCurrCd: string;
  /** 수입수량단위1단위가격 */
  public impQtyUt1UtPrc: string;
  /** 수입수량단위1통화코드 */
  public impQtyUt1CurrCd: string;
  /** 수입수량단위2단위가격 */
  public impQtyUt2UtPrc: string;
  /** 수입수량단위2통화코드 */
  public impQtyUt2CurrCd: string;
  /** 수입수량단위3단위가격 */
  public impQtyUt3UtPrc: string;
  /** 수입수량단위3통화코드 */
  public impQtyUt3CurrCd: string;
  /** 수출총중량단위가격 */
  public expGswgUtPrc: string;
  /** 수출총중량통화코드 */
  public expGswgCurrCd: string;
  /** 수출순중량단위가격 */
  public expNtwgUtPrc: string;
  /** 수출순중량통화코드 */
  public expNtwgCurrCd: string;
  /** 수출수량단위1단위가격 */
  public expQtyUt1UtPrc: string;
  /** 수출수량단위1통화코드 */
  public expQtyUt1CurrCd: string;
  /** 수출수량단위2단위가격 */
  public expQtyUt2UtPrc: string;
  /** 수출수량단위2통화코드 */
  public expQtyUt2CurrCd: string;
  /** 수출수량단위3단위가격 */
  public expQtyUt3UtPrc: string;
  /** 수출수량단위3통화코드 */
  public expQtyUt3CurrCd: string;
  /** 최고가격여부 */
  public topPrcYn: string;
  /** 과세기준가격변경여부 */
  public txBasePrcChgYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 시장가격코드 (조회) */
  public searchMrktPrcCd: string;
  /** 시장가격명 (조회) */
  public searchMrktPrcNm: string;
  /** 적용시작일자 (조회) */
  public searchMrktPrcAplyStrtDt: string;
  /** 적용종료일자 (조회) */
  public searchMrktPrcAplyEndD: string;

  constructor(){
    super();

    this.mrktPrcCd = '';
    this.mrktPrcAplyStrtDt = '';
    this.mrktPrcAplyEndDt = '';
    this.mrktPrcNm = '';
    this.impGswgUtPrc = '';
    this.impGswgCurrCd = '';
    this.impNtwgUtPrc = '';
    this.impNtwgCurrCd = '';
    this.impQtyUt1UtPrc = '';
    this.impQtyUt1CurrCd = '';
    this.impQtyUt2UtPrc = '';
    this.impQtyUt2CurrCd = '';
    this.impQtyUt3UtPrc = '';
    this.impQtyUt3CurrCd = '';
    this.expGswgUtPrc = '';
    this.expGswgCurrCd = '';
    this.expNtwgUtPrc = '';
    this.expNtwgCurrCd = '';
    this.expQtyUt1UtPrc = '';
    this.expQtyUt1CurrCd = '';
    this.expQtyUt2UtPrc = '';
    this.expQtyUt2CurrCd = '';
    this.expQtyUt3UtPrc = '';
    this.expQtyUt3CurrCd = '';
    this.topPrcYn = '';
    this.txBasePrcChgYn = '';
    this.delYn = '';
    this.searchMrktPrcCd = '';
    this.searchMrktPrcNm = '';
    this.searchMrktPrcAplyStrtDt = '';
    this.searchMrktPrcAplyEndD = '';    
  }

  public searchValid = {
    
  };
}
