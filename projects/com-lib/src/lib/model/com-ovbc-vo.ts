import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * !==해외거래처 Vo==!
 *
 * Jeong SeungJin
 */
export class ComOvbcVo extends DefaultVo {
  /** Code d'operateur etranger !== 해외거래처코드 ==! */
  public ovrsBucnCd: string;
  /** Code d'operateur etranger !== 해외거래처코드 ==! */
  // public ovrsBucnNm: string;
  /** Nom de societe de l'operateur etranger !== 해외거래처업체명 ==! */
  public ovrsBucnCoNm: string;
  /** Nom du representant de l'operateur etranger !== 해외거래처대표자명 ==! */
  public ovrsBucnRppnNm: string;
  /** Code de pays de l'operateur etranger !== 해외거래처국가코드 ==! */
  public ovrsBucnCntyCd: string;
  /** Code de pays de l'operateur etranger !== 해외거래처국가코드 ==! */
  public ovrsBucnCntyNm: string;
  /** Code de ville de l'opérateur étranger !== 해외거래처도시코드 ==! */
  public ovrsBucnCityCd: string;
  /** Code de ville de l'opérateur étranger !== 해외거래처도시코드 ==! */
  public ovrsBucnCityNm: string;
  /** Adresse de l'operateur etranger !== 해외거래처주소 ==! */
  public ovrsBucnAddr: string;
  /** N° de telephone de l'operateur etranger !== 해외거래처전화번호 ==! */
  public ovrsBucnTlphNo: string;
  /** E-mail de l'operateur etranger !== 해외거래처이메일 ==! */
  public ovrsBucnEml: string;
  /** Utilise ON !== 사용여부 ==! */
  public useYn: string;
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
  /** Date d'enregistrement !==등록일자==! */
  public rgsrDt: string;

  constructor(){
    super();

    // this.ovrsBucnNm = '';
    this.ovrsBucnCd = '';
    this.ovrsBucnCoNm = '';
    this.ovrsBucnRppnNm = '';
    this.ovrsBucnCntyNm = '';
    this.ovrsBucnCntyCd = '';
    this.ovrsBucnCityCd = '';
    this.ovrsBucnCityNm = '';
    this.ovrsBucnAddr = '';
    this.ovrsBucnTlphNo = '';
    this.ovrsBucnEml = '';
    this.useYn = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.rgsrDt = '';
  }

  public searchValid = {
    ovrsBucnCd: [ValidUtil.maxLength(17)],
    ovrsBucnCoNm: [ValidUtil.byteMax(70)],
    ovrsBucnRppnNm: [ValidUtil.byteMax(70)],
    ovrsBucnCntyCd: [ValidUtil.required, ValidUtil.maxLength(2)],
    ovrsBucnCityCd: [ValidUtil.byteMax(5)],
    ovrsBucnAddr: [ValidUtil.byteMax(140)],
    ovrsBucnTlphNo: [ValidUtil.maxLength(50)],
    ovrsBucnEml: [ValidUtil.maxLength(50)],
    delYn: [ValidUtil.maxLength(1)],
    useYn: [ValidUtil.maxLength(1)]
  };
}
