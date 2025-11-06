import { DefaultVo } from 'cmm-lib';

export class ComWrhsVo extends DefaultVo {
  /* 창고코드 */
  public wrhsCd: string;
  /* 사업자등록번호 */
  public prptTin: string;
  /** Code de declaration de l'entreprise !== 업체신고코드 ==! */
  public coDclrCd: string;
  /** Code de declaration de l'entreprise !== 업체신고코드 ==! */
  public coDclrNm: string;
  /** @TODO : 번역필요 !== 창고명 ==! */
  public wrhsNm: string;
  /** N° de RCCM !== 사업자등록번호 ==! */
  public tin: string;
  /** !== 창고구분코드 ==! */
  public wrhsTpCd: string;
  /** !== 창고구분코드 ==! */
  public wrhsTpNm: string;
  /** !== 엉트르뽀구분코드 ==! */
  public etrpTpCd: string;
  /** !== 엉트르뽀구분코드 ==! */
  public etrpTpNm: string;
  /** !== 창고전화번호 ==! */
  public wrhsTlphNo: string;
  /** !== 창고팩스번호 ==! */
  public wrhsFaxNo: string;
  /** !== 창고이메일 ==! */
  public wrhsEml: string;
  /** !== 창고주소 ==! */
  public wrhsAddr: string;
  /** !== 창고보관일수 ==! */
  public wrhsSfkpDcnt: number;
  /** !== 하역가능여부 ==! */
  public ldunPsblYn: string;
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
  /** locale */
  public locale: string;

  constructor(){
    super();
    this.wrhsCd = '';
    this.prptTin = '';
    this.tin = '';
    this.coDclrNm = '';
    this.coDclrCd = '';
    this.wrhsNm = '';
    this.wrhsTlphNo = '';
    this.wrhsFaxNo = '';
    this.wrhsEml = '';
    this.wrhsAddr = '';
    this.wrhsTpNm = '';
    this.wrhsTpCd = '';
    this.wrhsSfkpDcnt = 0;
    this.ldunPsblYn = '';
    this.etrpTpNm = '';
    this.etrpTpCd = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.locale = '';
  }
}
