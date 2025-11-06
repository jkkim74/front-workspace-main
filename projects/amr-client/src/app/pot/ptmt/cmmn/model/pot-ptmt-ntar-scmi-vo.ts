import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시물 댓글내역 조회 Vo
 *
 * jsj
 */
export class PotPtmtNtarScmiVo extends DefaultVo {

  /** 게시물일련번호 **/
  public ntarSrno: number;
  /** 댓글일련번호 */
  public scmiSrno: number;
  /**	댓글내용 */
  public scmiCn: string;
  /** 작성자ID */
  public scmiMdpnId: string;
  /** 작성자명 */
  public scmiMdpnNm: string;
  /** 작성일시 */
  public scmiMakeDttm: string;
  /** 상위댓글일련번호 */
  public uprScmiSrno: number;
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
  /** 댓글의 댓글 폼 제어 변수 */
  public showYn: boolean;
  /** 댓글 수정 폼 제어 변수 */
  public showUptFrm: boolean;
  /** 2레벨 댓글 목록 */
  public twoDepScmiList: Array<PotPtmtNtarScmiVo>;
  public updateCn: string;

  constructor(){
    super();

    this.ntarSrno = 0;
    this.scmiSrno = 0;
    this.scmiCn = '';
    this.scmiMdpnId = '';
    this.scmiMdpnNm = '';
    this.scmiMakeDttm = '';
    this.uprScmiSrno = null;
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.showYn = false;
    this.showUptFrm = false;
    this.twoDepScmiList = new Array<PotPtmtNtarScmiVo>();
    this.updateCn = '';
  }

  public inputValid = {
    ntarSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    scmiSrno: ValidUtil.maxLength(22),
    scmiCn: ValidUtil.maxLength(4000),
    scmiMdpnId: ValidUtil.maxLength(50)
  };
}
