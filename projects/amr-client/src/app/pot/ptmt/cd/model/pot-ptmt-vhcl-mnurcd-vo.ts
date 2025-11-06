import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
/**
 * @TODO 번역필요
 * !== 차량제조사코드 Vo==!
 *
 * Lee Yunjeong
 */
export class PotPtmtVhclMnurcdVo extends DefaultVo {

  /** @TODO : 번역필요 !== 차량제조사코드 ==! */
  public vhclMnurCd: string;

  /** @TODO : 번역필요 !== 차량제조사명 ==! */
  public vhclMnurNm: string;      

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

  /** @TODO : 번역필요 !== 변경전차량모델코드 ==! */
  public bfchVhclMnurCd: string;

  constructor(){
    super();

    this.vhclMnurCd = '';
    this.vhclMnurNm = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.bfchVhclMnurCd = '';
  }

  public searchValid = {
    vhclMnurCd : [ValidUtil.maxLength(4)],
    vhclMnurNm : [ValidUtil.byteMax(255)]
  };

  public inputValid = {
    vhclMnurCd : [ValidUtil.required, ValidUtil.minLength(4), ValidUtil.maxLength(4)],
    vhclMnurNm : [ValidUtil.required, ValidUtil.byteMax(255)]
  };
}
