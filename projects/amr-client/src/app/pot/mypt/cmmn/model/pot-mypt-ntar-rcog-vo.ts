import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시물 추천자 내역 조회 Vo
 *
 * jsj
 */
export class PotMyptNtarRcogVo extends DefaultVo {

  /** 게시물일련번호 **/
  public ntarSrno: number;
  /** 추천자ID **/
  public rcmdId: string;
  /** 삭제여부 **/
  public delYn: string;
  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstRgsrDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;

  constructor(){
    super();

    this.ntarSrno = 0;
    this.rcmdId = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

  public searchValid = {
    ntarSrno: ValidUtil.maxLength(22),
    rcmdId: ValidUtil.maxLength(50),
    delYn: ValidUtil.maxLength(1)
  };

  public inputValid = {
    ntarSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    rcmdId: [ValidUtil.required, ValidUtil.maxLength(50)],
    delYn: ValidUtil.maxLength(1)
  };
}
