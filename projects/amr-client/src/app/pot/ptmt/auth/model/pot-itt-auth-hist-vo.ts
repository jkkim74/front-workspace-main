import { DefaultVo } from 'cmm-lib';

export class PotIttAuthHistVo extends DefaultVo {
  /** Code d'organisme 기관코드(유관기관) */
  public ittCd: string;
  /** ID de rôle 역할ID */
  public roleId: string;
  /** Numéro de série  메뉴일련번호 */
  public srno: string;
  /**   권한부여코드 */
  public authAthzCd: string;
  /**   권한부여명 */
  public authAthzNm: string;
  /**   작업자  */
  public wrkrId: string;
  /**   작업일시  */
  public wrkrDttm: string;
  /** Suppression ON  삭제여부  */
  public delYn: string;
  /** ID du premier enregistrant   최초등록자ID  */
  public frstRegstId: string;
  /** Date et heure de premier enregistrement  최초등록일시  */
  public frstRgsrDttm: string;
  /** ID du modificateur final  최종변경자ID  */
  public lastChprId: string;
  /** Date et heure de modification finale  최종변경일시  */
  public lastChgDttm: string;

  constructor(){
    super();

    this.ittCd = '';
    this.roleId = '';
    this.authAthzCd = '';
    this.authAthzNm = '';
    this.srno = '';
    this.wrkrId = '';
    this.wrkrDttm = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';

  }
}
