import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * TIN Vo
 *
 * Jeong SeungJin
 */
export class ComTinVo extends DefaultVo {

  /** N° de RCCM !== 사업자등록번호 ==! */
  public tin: string;

  /** Entreprise !== 업체명 ==! */
  public coNm: string;

  /** N° de telephone principale !== 대표전화번호 ==! */
  public rprsTlphNo: string;

  /** Nom du lieu !== 업체주소 ==! */
  public coAddr: string;

  /** !== 대표이메일 ==! */
  public rprsEml: string;

	/** Code de type d'entreprise  !== 업체구분코드 ==! */
  public tinTpCd: string;

  /** Code de type d'entreprise  !== 업체구분코드명 ==! */
	public tinTpNm: string;

  /** 체크박스 */
  public chkSel: boolean;

  /** 최초체크 */
  public frstChk: string;

  /** inputCds */
  public inputCds: string;

  constructor() {
    super();

    this.tin = '';
    this.coNm = '';
    this.rprsTlphNo = '';
    this.coAddr = '';
    this.rprsEml = '';
    this.tinTpCd = '';
    this.tinTpNm = '';
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
  }

  public searchValid = {
    tin: ValidUtil.maxLength(17),
    coNm: ValidUtil.maxLength(70),
    mnBizNm: ValidUtil.maxLength(300)
  };
}
