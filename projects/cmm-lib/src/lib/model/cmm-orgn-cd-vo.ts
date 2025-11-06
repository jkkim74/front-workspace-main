import { DefaultVo } from './DefaultVo';

/**
 * !==조직코드 조회 Vo==!
 *
 * Jeong SeungJin
 */
export class CmmOrgnCdVo extends DefaultVo {

  /** Niveau de l'arborescence !== 트리레벨 ==! */
  public lev: string;
  /** Itinéraire de l'arborescence !== 트리경로 ==! */
  public orgnMgmtPath: string;
  /** Itinéraire de l'arborescence !== 트리경로 ==! */
  public orgnPath: string;
  /** Code de service !== 조직코드 ==! */
  public orgnCd: string;
  /** Nom du service !== 조직명 ==! */
  public orgnNm: string;
  /** Code de service !== 조직관리코드 ==! */
  public orgnMgmtCd: string;
  /** Code de service supérieur !== 상위조직코드 ==! */
  public uprOrgnMgmtCd: string;
  /** Code de service au plus supérieur !== 최상위조직코드 ==! */
  public hsrkOrgnMgmtCd: string;
  /** Catégorie de service !== 조직구분코드(POT_0002) ==! */
  public orgnTpCd: string;
  /** N° de telephone principale !== 대표전화번호 ==! */
  public rprsTlphNo: string;
  /** !== 조직상태코드(COM_0029): 01(정상), 02(정지), 03(폐쇄) ==! */
  public orgnSttsCd: string;
  /** Nom d'affichage !== 트리화면표시명 ==! */
	public displayName: string;

  constructor(){
    super();

    this.lev = '';
    this.orgnMgmtPath = '';
    this.orgnPath = '';
    this.orgnCd = '';
    this.orgnNm = '';
    this.orgnMgmtCd = '';
    this.uprOrgnMgmtCd = '';
    this.hsrkOrgnMgmtCd = '';
    this.orgnTpCd = '';
    this.rprsTlphNo = '';
    this.orgnSttsCd = '';
    this.displayName = '';
  }
}
