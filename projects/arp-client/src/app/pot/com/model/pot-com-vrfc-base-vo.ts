import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { PotComVrfcBaseDtlVo } from './pot-com-vrfc-base-dtl-vo';

/**
 * !==공통검증기준 Vo==!
 *
 * Jeong SeungJin
 */
export class PotComVrfcBaseVo extends DefaultVo {

  /** Code de document !== 문서코드 ==! */
  public docCd: string;

  public docRprsCd: string;

  public docDtlCd: string;

  /** ID de programme de verification preliminaire !== 사전검증프로그램ID ==! */
  public bfhnVrfcPrgmId: string;

  /** TODO 번역필요 !== 사전검증항목수 ==! */
  public bfhnVrfcItemCnt: string;

  /** Code de domaine de travail !== 업무분류코드 ==! */
  public bsopClsfNm: string;

  /** Code de domaine de travail !== 업무분류코드 ==! */
  public bsopClsfCd: string;

  /** Nom du document !== 문서명 ==! */
  public docNm: string;

  /** Verification preliminaire ON !== 사전검증여부 ==! */
  public bfhnVrfcYn: string;

  /** Suppression ON !== 삭제여부 ==! */
  public delYn: string;

  /** ID du premier enregistrant  !== 최초등록자ID ==! */
  public frstRegstId: string;

  /** Date et heure de premier enregistrement !== 최초등록일시 ==! */
  public frstRgsrDttm: string;

  /** ID du modificateur final !== 최종변경자ID ==! */
  public lastChprId: string;

  /** Date et heure de modification finale !== 최종변경일시 ==! */
  public lastChgDttm: string;

  /** 상세정보목록 */
  public vrfcBaseDtlList: Array<PotComVrfcBaseDtlVo> = new Array<PotComVrfcBaseDtlVo>();


  constructor(){
    super();

    this.docCd = '';
    this.bfhnVrfcPrgmId = '';
    this.bsopClsfNm = '';
    this.bsopClsfCd = '';
    this.docNm = '';
    this.bfhnVrfcYn = '';
    this.docRprsCd = '';
    this.docDtlCd = '';
  }

  public searchValid = {

  };

  public inputValid = {
    docCd: [ValidUtil.required, ValidUtil.maxLength(12)],
    bfhnVrfcPrgmId: [ValidUtil.required, ValidUtil.maxLength(50)],
    bsopClsfCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    docNm: [ValidUtil.required, ValidUtil.maxLength(300)],
    bfhnVrfcYn: [ValidUtil.required, ValidUtil.maxLength(1)]
  };
}
