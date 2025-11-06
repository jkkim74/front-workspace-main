import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시물 조회 내역 Vo
 *
 * jsj
 */
export class PotMyptNtarInqtVo extends DefaultVo {

  /** 게시물일련번호 **/
  public ntarSrno: number;
  /** 조회자ID */
  public iqpnId: string;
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

  constructor(){
    super();

    this.ntarSrno = 0;
    this.iqpnId = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
    ntarSrno: ValidUtil.maxLength(22),
    iqpnId: ValidUtil.maxLength(50)
  };

  public inputValid = {
    ntarSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    iqpnId: [ValidUtil.required, ValidUtil.maxLength(50)]
  };
}
