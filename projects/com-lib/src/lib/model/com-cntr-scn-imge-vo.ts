import { DefaultVo } from 'cmm-lib';

export class ComCntrScnImgeVo extends DefaultVo {
  /** 컨테이너 번호 */
  public cntrNo: string;
  /** 수신일시 */
  public rcpnDttm: string;
  /** 스캔업체구분코드  */
  public scnCoTpCd: string;
  /** 스캔업체구분명  */
  public scnCoTpNm: string;
  /** 첨부파일ID */
  public atchFileId: string;
  /** 참조번호 */
  public reffNo: string;
  /** 수출입구분코드 */
  public imexTpCd: string;
  /** 수출입구분명 */
  public imexTpNm: string;
  /** !== 컨테이너검사결과코드 ==! */
  public cntrAnayRsltCd: string;
  /** url !== 컨테이너스캔이미지URL ==! */
  public cntrScnUrl: string;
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
    this.cntrNo = '';
    this.rcpnDttm = '';
    this.scnCoTpCd = '';
    this.scnCoTpNm = '';
    this.atchFileId = '';
    this.reffNo = '';
    this.imexTpCd = '';
    this.imexTpNm = '';
    this.cntrAnayRsltCd = '';
    this.cntrScnUrl = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
  }

}
