import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * !==라벨 Vo==!
 *
 * Jeong SeungJin
 */
export class PotComLblVo extends DefaultVo {

  /** 라벨ID */
  public lblId: string;
  /** 업무분류코드명 */
  public bsopClsfNm: string;
  /** 업무분류코드 */
  public bsopClsfCd: string;
  /** 라벨구분코드 */
  public lblTpcd: string;
  /** 사용여부 */
  public useYn: string;
  /** 삭제여부 */
  public delYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;

  /** 라벨명 */
  public lblNm: string;
  /** 한국어라벨명 */
  public lblNmKo: string;
  /** 영어라벨명 */
  public lblNmEn: string;
  /** Nom du libelle !== 프랑스라벨명 ==! */
  public lblNmFr: string;

  constructor(){
    super();

    this.lblId = '';
    this.bsopClsfNm = '';
    this.bsopClsfCd = '';
    this.lblTpcd = 'L';
    this.useYn = '';
    this.delYn = '';
    this.lblNm = '';
    this.lblNmKo = '';
    this.lblNmEn = '';
    this.lblNmFr = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
    bsopClsfCd: [ValidUtil.required, ValidUtil.maxLength(12)]
  };
}
