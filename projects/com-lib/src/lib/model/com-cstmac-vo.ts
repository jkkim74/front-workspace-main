import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 *
 * !==세관계좌 Vo==!
 *
 * Park HanJung
 */
export class ComCstmacVo extends DefaultVo {
  /** @TODO : 번역필요 !== 조직관리코드 ==! */
  public orgnMgmtCd: string;
  /** Code d'organisation !== 조직코드 ==! */
  public orgnCd: string;
  /** Nom de la structure !== 조직명 ==! */
  public orgnNm: string;
  /** N° de compte bancaire !== 계좌번호 ==! */
  public acNo: string;
  /** Nom du compte bancaire  !== 계좌명 ==! */
  public acNm: string;
  /** Code de banque !== 은행코드 ==! */
  public bnkCd: string;
  /** Code de banque !== 은행코드 ==! */
  public bnkNm: string;
  /** Nom de l'usage du compte bancaire !== 계좌용도명 ==! */
  public acUsgNm: string;
  /** Utilise ON !== 사용여부 ==! */
  public useYn: string;
  /** Suppression ON !== 삭제여부 ==! */
  public delYn: string;

  constructor(){
    super();

    this.orgnNm = '';
    this.orgnMgmtCd = '';
    this.orgnCd = '';
    this.acNm = '';
    this.bnkNm = '';
    this.bnkCd = '';
    this.acNo = '';
    this.acUsgNm = '';
    this.useYn = '';
    this.delYn = '';
  }

  public searchValid = {
    orgnMgmtCd: ValidUtil.maxLength(17),
    acNo: ValidUtil.maxLength(20)
  };
}
