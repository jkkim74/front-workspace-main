import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 *
 * !==공휴일 Vo==!
 *
 * Park HanJung
 */
export class ComHldyVo extends DefaultVo {
  /** Année de référence !== 기준년도 ==! */
  public baseYy: string;
  /** Date de référence !== 기준일자 ==! */
  public baseDt: string;
  /** Nom du jour ferie !== 공휴일명 ==! */
  public hldyNm: string;
  /** 번역필요 !== 공휴일구분코드 ==! */
  public hldyTpCd: string;
  /** 번역필요 !== 공휴일구분코드명 ==! */
  public hldyTpNm: string;
  /** Nom de la structure !== 조직명 ==! */
  public orgNm: string;
  /** Code d'organisation !== 조직코드 ==! */
  public orgCd: string;
  /** Suppression ON !== 삭제여부 ==! */
  public delYn: string;

  constructor(){
    super();

    this.baseYy = '';
    this.baseDt = '';
    this.orgNm = '';
    this.orgCd = '';
    this.hldyTpNm = '';
    this.hldyTpCd = '';
    this.hldyNm = '';
    this.delYn = '';
  }

  public searchValid = {
    baseYy: ValidUtil.maxLength(4),
    hldyTpCd: ValidUtil.maxLength(2),
    orgCd: ValidUtil.maxLength(5)
  };
}
