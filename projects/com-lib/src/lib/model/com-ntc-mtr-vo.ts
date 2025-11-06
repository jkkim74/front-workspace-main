import { DefaultVo } from 'cmm-lib';
import { CmmUploadInf } from 'cmm-lib';

/**
 * Avis
 * !==공지사항==!
 *
 * Jeong SeungJin
 */
export class ComNtcMtrVo extends DefaultVo {

  /** N° de série d'annonce !== 공지사항일련번호 ==! */
  public ntcMtrSrno: number;
  /** Code de catégorie de classification d'application des cibles !== 대상응용분류코드 ==! */
  public trgtAppClsfCd: string;
  /** Code de gestion de l'organisation !== 조직관리코드 ==! */
  public orgnMgmtCd: string;
  /** Code de catégorie d'annonce !== 공지구분코드 ==! */
  public ntcTpCd: string;
  /** Titre de l'annonce !== 공지제목 ==! */
  public ntcTtle: string;
  /** Contenu de l'annonce !== 공지내용 ==! */
  public ntcCn: string;
  /** ID de l'auteur !== 작성자ID ==! */
  public mdpnId: string;
  /** Nom de l'auteur !== 작성자명 ==! */
  public mdpnNm: string;
  /** Date de saisie !== 작성일시 ==! */
  public makeDttm: string;
  /** Nombre de vues !== 조회건수 ==! */
  public inqtCnt: number;
  /** Publication sur le portail !== 포털게시여부 ==! */
  public prtlBltnYn: string;
  /** Urgent  Annonce O/N !== 긴급공지여부 ==! */
  public emrgNtcYn: string;
  /** 팝업존 게시여부 */
  public ppupBltnYn: string;
  /** 개별공지여부 */
  public indivYn:string;
  /** ID d'approbation  !== 결재ID ==! */
  public aprvId: string;
  /** ID de la pièce jointe !== 첨부파일ID ==! **/
  public atchFileId: string;
  
  /** Suppression ON !== 삭제여부 ==! */
  public delYn:string;
  /** ID du premier enregistrant  !== 최초등록자ID ==! */
  public frstRegstId:string;
  /** Date et heure de premier enregistrement !== 최초등록일시 ==! */
  public frstRgsrDttm:string;
  /** ID du modificateur final !== 최종변경자ID ==! */
  public lastChprId:string;
  /** Date et heure de modification finale !== 최종변경일시 ==! */
  public lastChgDttm:string;
  /** Date et heure de modification finale !== 첨부파일 ==! */
  public fileList: CmmUploadInf[];
  public makeYear: string; // 작성년도: 메인화면 표시용도
  public makeDay: string; // 작성월일: 메인화면 표시용도
  public prmtId: string; // 파라미터ID

  constructor(){
    super();

    this.ntcMtrSrno = 0;
    this.trgtAppClsfCd = '';
    this.orgnMgmtCd = '';
    this.ntcTpCd = '';
    this.ntcTtle = '';
    this.ntcCn = '';
    this.mdpnId = '';
    this.mdpnNm = '';
    this.makeDttm = '';
    this.inqtCnt = 0;
    this.prtlBltnYn = 'N';
    this.emrgNtcYn = 'N';
    this.aprvId = '';
    this.atchFileId = '';
    this.delYn = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.indivYn = 'N';
    this.fileList = [];
    this.makeYear = '';
    this.makeDay = '';
    this.ppupBltnYn = 'N';
    this.prmtId = '';
  }
}
