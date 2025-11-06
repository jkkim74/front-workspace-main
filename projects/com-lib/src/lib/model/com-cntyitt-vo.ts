import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 *
 * !==국가기관 Vo==!
 *
 * Park HanJung
 */
export class ComCntyittVo extends DefaultVo {

  /** !== 국가기관코드 ==! */
  public cntyIttCd: string;
  /** !== 국가기관명 ==! */
  public cntyIttNm: string;
  /** !== 국가기관약어명 ==! */
  public cntyIttAbrtNm: string;
  /** !== 폐지여부 ==! */
  public abltYn: string;
  /** Date de suppression !== 폐지일자 ==! */
  public abltDt: string;
  /** Suppression ON !== 삭제여부 ==! */
  public delYn: string;

  constructor(){
    super();

    this.cntyIttCd = '';
    this.cntyIttNm = '';
    this.cntyIttAbrtNm = '';
    this.abltYn = '';
    this.abltDt = '';
    this.delYn = '';
  }

  public searchValid = {
    cntyIttCd: ValidUtil.maxLength(5),
    cntyIttNm: ValidUtil.maxLength(150),
    cntyIttAbrtNm: ValidUtil.maxLength(50)
  };
}
