import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시물 댓글내역 조회 Vo
 *
 * jsj
 */
export class PotMyptNtarScmiVo extends DefaultVo {

  /** 게시물일련번호 */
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
  /** 2레벨 댓글 목록 */
  public twoDepScmiList: Array<PotMyptNtarScmiVo>;
  /** 수정내용 */
  public updateCn: string;
  /** 댓글 수정상태 여부 */
  public upYn: boolean;
  /** 2단계 댓글 수정상태 여부 */
  public up2Yn: boolean;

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
    this.twoDepScmiList = new Array<PotMyptNtarScmiVo>();
    this.updateCn = '';
    this.upYn = false;
    this.up2Yn = false;
  }

  public inputValid = {
    ntarSrno: [ValidUtil.required, ValidUtil.maxLength(22)],
    scmiSrno: ValidUtil.maxLength(22),
    scmiCn: [ValidUtil.required, ValidUtil.maxLength(4000)],
    scmiMdpnId: ValidUtil.maxLength(50)
  };
}
