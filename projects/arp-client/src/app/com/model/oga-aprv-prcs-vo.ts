import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { OgaAprvOrdrVo } from './oga-aprv-ordr-vo';

/**
 * 결재처리 Vo
 *
 * Jeong SeungJin
 */
export class OgaAprvPrcsVo extends DefaultVo{
  /** Choisir une cellule de la grille !==그리드선택==! */
  public chkSel: boolean;
  /** ID d'utilisateur !==사용자ID==! */
  public userId: string;
  /** ID de l'approbation !==결재ID==! */
  public aprvId: string;
  /** Code de statut du traitement d'approbation !==결재처리상태코드==! */
  public aprvPrcsSttsCd: string;
  /** Code de type de travail !==업무분류코드==! */
  public bsopClsfCd: string;
  /** Code de catégorie de l'opération d'approbation  !==결재업무구분코드==! */
  public aprvBsopTpCd: string;
  /** ID du demandeur d'approbation !==결재신청사용자ID==! */
  public aprvRqstEmpUserId: string;
  /** Nom du demandeur d'approbation !==결재신청사용자명==! */
  public aprvRqstEmpUserNm: string;
  /** Code d'organisme du demandeur d'approbation !==결재신청기관코드==! */
  public aprvRqstIttCd: string;
  /** Code d'organisme du demandeur d'approbation !==결재신청기관명==! */
  public aprvRqstIttNm: string;
  /** Code de service du demandeur d'approbation !==결재신청부서코드==! */
  public aprvRqstDeptCd: string;
  /** Nom du service du demandeur d'approbation !==결재신청부서명==! */
  public aprvRqstDeptNm: string;
  /** Contenu de la demande d'approbation !==결재신청내용==! */
  public aprvRqstCn: string;
  /** N˚ de référence de l''approbation !==결재관련신고번호==! */
  public aprvReffNo: string;
  /** URL d'écran détaillée de d'approbation !==결재상세화면URL==! */
  public aprvDtlScrnUrl: string;
  /** Date et heure de la demande d'approbation !==결재신청일시==! */
  public aprvRqstDttm: string;
  /** Urgent O/N !==긴급결재신청여부==! */
  public emrgAprvRqstYn: string;
  /** Date et heure de demande d'approbation terminée !==결재처리완료일시==! */
  public aprvPrcsCmplDttm: string;
  /** N˚ de série du d'approbation !==결재일련번호==! */
  public aprvSrno: number;
  /** ID approbateur !==결재사용자ID==! */
  public aprvEmpUserId: string;
  /** Nom de l'approbateur !==결재사용자명==! */
  public aprvEmpUserNm: string;
  /** Code de résultat d'approbation !==결재결과코드==! */
  public aprvRsltCd: string;
  /** Avis de l'approbation !==결재의견내용==! */
  public aprvOpinCn: string;
  /** Date et heure de traitement d'approbation !==결재처리일시==! */
  public aprvPrcsDttm: string;
  /** Prochain approbateur !==다음결재사용자ID==! */
  public nextAprvEmpUserId: string;
  /** N˚ de série du niveau d'approbation !==결재선일련번호==! */
  public aprlSrno: number;
  /** Code de l'organisme de l'approbateur !==결재기관코드==! */
  public aprvIttCd: string;
  /** Nom de l'organisme de l'approbateur !==결재기관명==! */
  public aprvIttNm: string;
  /** Code de service de l'approbateur !==결재부서코드==! */
  public aprvDeptCd: string;
  /** Nom du service de l'approbateur !==결재부서명==! */
  public aprvDeptNm: string;
  /** Décision arbitraire O/N !==전결여부==! */
  public dcabYn: string;
  /** Ordre des approbations !==결재순서==! */
  public aprvOrdr: number;
  /** Approbateur postérieur !==이후결재자==! */
  public afEmp: string;
  /** Code de résultat  de l'approbateur postérieur !==이후결재자결과==! */
  public afRslt: string;
  /** Approbateur précédent !==이전결재자==! */
  public bfEmp: string;
  /** Code de résultat du prochain approbateur !==이전결재자결과==! */
  public bfRslt: string;
  /** Premier approbateur O/N !==첫결재자여부==! */
  public firstYn: string;
  /** Dernier approbateur O/N !==최종결재자여부==! */
  public lastYn: string;
  /** Possible O/N pour l'approbation  !==결재처리가능여부==! */
  public aprvPsblYn: string;
  /** Modèle de catégorie d'approbation !==결재구분패턴==! */
  public aprvTpPt: string;
  /** Consultation de la navigation O/N !==내비게이션조회여부==! */
  public navbarYn: string;
  /** Liste de l'ordre d'approbation !==결재순서리스트==! */
  public aprvOrdrLst: Array<OgaAprvOrdrVo> = new Array<OgaAprvOrdrVo>();

  constructor(){
    super();
    this.chkSel = false;
    this.userId = '';
    this.aprvId = '';
    this.aprvPrcsSttsCd = '';
    this.bsopClsfCd = '';
    this.aprvBsopTpCd = '';
    this.aprvRqstEmpUserId = '';
    this.aprvRqstEmpUserNm = '';
    this.aprvRqstIttCd = '';
    this.aprvRqstIttNm = '';
    this.aprvRqstDeptCd = '';
    this.aprvRqstDeptNm = '';
    this.aprvRqstCn = '';
    this.aprvReffNo = '';
    this.aprvDtlScrnUrl = '';
    this.aprvRqstDttm = '';
    this.emrgAprvRqstYn = 'N';
    this.aprvPrcsCmplDttm = '';
    this.aprvSrno = 0;
    this.aprvEmpUserId = '';
    this.aprvEmpUserNm = '';
    this.aprvRsltCd = '';
    this.aprvOpinCn = '';
    this.aprvPrcsDttm = '';
    this.nextAprvEmpUserId = '';
    this.dcabYn = 'N';
    this.aprvOrdr = 0;
    this.aprlSrno = 0;
    this.aprvIttCd = '';
    this.aprvIttNm = '';
    this.aprvDeptCd = '';
    this.aprvDeptNm = '';
    this.afEmp = '';
    this.afRslt = '';
    this.bfEmp = '';
    this.bfRslt = '';
    this.firstYn = '';
    this.lastYn = '';
    this.aprvPsblYn = 'N';
    this.aprvTpPt = '';
    this.navbarYn = '';
  }

  public searchValid = {
    searchKeywordFrom : ValidUtil.required,
    searchKeywordTo : ValidUtil.required
  };

  public inputValid = {

  };

  public aprvSaveValid = {
    aprvRsltCd : ValidUtil.required,
    aprvOpinCn : [ValidUtil.required, ValidUtil.maxLength(1500)]
  };

  public aprvRqstValid = {
    aprvRqstEmpUserId : ValidUtil.required,
    aprvRqstEmpUserNm : ValidUtil.required,
    aprvRqstCn : [ValidUtil.required, ValidUtil.maxLength(4000)]
  };
}
