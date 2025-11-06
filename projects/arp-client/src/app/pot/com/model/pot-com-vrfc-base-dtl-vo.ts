import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * !==공통검증기준 상세 Vo==!
 *
 * Jeong SeungJin
 */
export class PotComVrfcBaseDtlVo extends DefaultVo {

  /** Code de document !== 문서코드 ==! */
  public docCd: string;

  public docRprsCd: string;

  public docDtlCd: string;

  /** Nom du document !== 문서명 ==! */
  public docNm: string;

  /** ID de programme de verification preliminaire !== 사전검증프로그램ID ==! */
  public bfhnVrfcPrgmId: string;

  /** TODO 번역필요 !== 사전검증항목수 ==! */
  public bfhnVrfcItemCnt: number;

  /** Code de domaine de travail !== 업무분류코드 ==! */
  public bsopClsfNm: string;

  /** Code de domaine de travail !== 업무분류코드 ==! */
  public bsopClsfCd: string;

  /** Verification preliminaire ON !== 사전검증여부 ==! */
  public bfhnVrfcYn: string;


  /** Nom de la table ciblee !== 대상테이블명 ==! */
  public trgtTblNm: string;

  /** Nom de la colonne ciblee !== 대상컬럼명 ==! */
  public trgtColNm: string;

  /** Nom de la table ciblee !== 대상테이블명 ==! */
  public trgtTblId: string;

  /** Nom de la colonne ciblee !== 대상컬럼명 ==! */
  public trgtColId: string;

  /** Nom de l'element de verification preliminaire !== 사전검증항목명 ==! */
  public bfhnVrfcClusNm: string;

  /** Ordre d'alignement des elements !== 항목정렬순서 ==! */
  public clusSortOrdr: number;

  public itemSn: number;

  /** Verification de code commun ON  !== 공통코드검증여부 ==! */
  public comnCdVrfcYn: string;

  /** Code commun  !== 공통코드 ==! */
  public comnNm: string;

  /** Code commun  !== 공통코드 ==! */
  public comnCd: string;

  /** Verification de code individuel ON  !== 개별코드검증여부 ==! */
  public indvCdVrfcYn: string;

  /** @TODO : 번역필요 !== 개별코드 ==! */
  public indvNm: string;

  /** @TODO : 번역필요 !== 개별코드 ==! */
  public indvCd: string;

  /** Nom de la table de code individuel !== 개별코드테이블명 ==! */
  public indvCdTblNm: string;

  /** Nom de la colonne de code individuel !== 개별코드컬럼명 ==! */
  public indvCdColNm: string;

  /** Contenu de la requete additionnelle de code individuel !== 개별코드추가쿼리내용 ==! */
  public indvCdAditQuryCn: string;

  /** Verification d'elements obligatoires ON !== 필수입력검증여부 ==! */
  public esntInpVrfcYn: string;

  /** Verification de montantquantite ON !== 금액수량검증여부 ==! */
  public amtQtyVrfcYn: string;

  /** Verification de validite de la date ON !== 일자유효성검증여부 ==! */
  public dtVldtVrfcYn: string;

  /** @TODO : 번역필요 !== 일자유효성구분내용 ==! */
  public dtVldtTpCn: string;

  /** Verification de validite des chiffres ON !== 숫자유효성검증여부 ==! */
  public numVldtVrfcYn: string;

  /** @TODO : 번역필요 !== 항목길이검증여부 ==! */
  public clusLenVrfcYn: string;

  /** @TODO : 번역필요 !== 항목길이 ==! */
  public clusLen: number;

  /** @TODO : 번역필요 !== 숫자자릿수검증여부 ==! */
  public numRscoVrfcYn: string;

  /** Nombre total de chiffres !== 전체자릿수 ==! */
  public alRsco: number;

  /** Nombre(s) decimal(aux) !== 소수점미만자랏수 ==! */
  public dcmlUndrRsco: number;

  /** @TODO : 번역필요 !== 오류키순서 ==! */
  public erkyOrdr: number;

  /** @TODO : 번역필요 !==  ==! */
  public prtlVrfcYn: string;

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

  /** Nom de l'element de verification preliminaire !== 사전검증항목명 ==! */
  public bfhnVrfcClusNmKo: string;
  public bfhnVrfcClusNmEn: string;
  public bfhnVrfcClusNmFr: string;

  /** Nom de la table ciblee !== 대상테이블명 ==! */

  public tblId: string;

  /** Nom de la colonne ciblee !== 대상컬럼명 ==! */

  public colId: string;

  /** Nom de la table ciblee !== 대상테이블명 ==! */

  public tblNm: string;

  /** Nom de la colonne ciblee !== 대상컬럼명 ==! */

  public colNm: string;

  public docCdFormat: string;

  public locale: string;

  public bfhnVrfcClusLblId: string;
  public bfhnVrfcClusLblNm: string;
  constructor(){
    super();
    this.bfhnVrfcClusLblId = '';
    this.bfhnVrfcClusLblNm = '';
    this.locale = '';
    this.docCdFormat = '';
    this.tblId = '';
    this.colId = '';
    this.tblNm = '';
    this.colNm = '';
    this.docNm = '';
    this.docCd = '';
    this.trgtTblNm = '';
    this.trgtColNm = '';
    this.bfhnVrfcClusNmKo = '';
    this.bfhnVrfcClusNmEn = '';
    this.bfhnVrfcClusNmFr = '';
    this.bfhnVrfcClusNm = '';
    this.clusSortOrdr = 1;
    this.comnCdVrfcYn = 'N';
    this.comnNm = '';
    this.comnCd = '';
    this.indvCdVrfcYn = 'N';
    this.indvNm = '';
    this.indvCd = '';
    this.indvCdTblNm = '';
    this.indvCdColNm = '';
    this.indvCdAditQuryCn = '';
    this.esntInpVrfcYn = 'N';
    this.amtQtyVrfcYn = 'N';
    this.dtVldtVrfcYn = 'N';
    this.dtVldtTpCn = '';
    this.numVldtVrfcYn = 'N';
    this.clusLenVrfcYn = 'N';
    this.clusLen = 0;
    this.numRscoVrfcYn = 'N';
    this.alRsco = 0;
    this.dcmlUndrRsco = 0;
    this.erkyOrdr = null;
    this.prtlVrfcYn = 'Y';
    this.bfhnVrfcItemCnt = 0;
    this.itemSn = 0;
    this.bsopClsfCd = '';
    this.docRprsCd = '';
    this.docDtlCd = '';

  }

  public searchValid = {};

  public inputValid = {
    docCd: [ValidUtil.required, ValidUtil.maxLength(12)],
    trgtTblNm: [ValidUtil.required, ValidUtil.maxLength(75)],
    trgtColNm: [ValidUtil.required, ValidUtil.maxLength(150)],
    bfhnVrfcClusLblId: [ValidUtil.required, ValidUtil.maxLength(150)],
    // bfhnVrfcClusNmEn: [ValidUtil.required, ValidUtil.maxLength(300)],
    // bfhnVrfcClusNmFr: [ValidUtil.required, ValidUtil.maxLength(300)],
    clusSortOrdr: ValidUtil.maxLength(22),
    comnCdVrfcYn: ValidUtil.maxLength(1),
    comnCd: ValidUtil.maxLength(150),
    indvCdVrfcYn: ValidUtil.maxLength(1),
    indvCd: ValidUtil.maxLength(150),
    indvCdTblNm: ValidUtil.maxLength(75),
    indvCdColNm: ValidUtil.maxLength(150),
    indvCdAditQuryCn: ValidUtil.maxLength(1000),
    esntInpVrfcYn: ValidUtil.maxLength(1),
    amtQtyVrfcYn: ValidUtil.maxLength(1),
    dtVldtVrfcYn: ValidUtil.maxLength(1),
    dtVldtTpCn: ValidUtil.maxLength(750),
    numVldtVrfcYn: ValidUtil.maxLength(1),
    clusLenVrfcYn: ValidUtil.maxLength(1),
    clusLen: ValidUtil.maxLength(22),
    numRscoVrfcYn: ValidUtil.maxLength(1),
    alRsco: ValidUtil.maxLength(22),
    dcmlUndrRsco: ValidUtil.maxLength(22),
    erkyOrdr: ValidUtil.maxLength(22),
    prtlVrfcYn: ValidUtil.maxLength(1)
  };
  public inputBaseValid = {
    docCd: [ValidUtil.required, ValidUtil.maxLength(9)],
    bfhnVrfcPrgmId: [ValidUtil.required, ValidUtil.maxLength(50)],
    bsopClsfCd: [ValidUtil.required, ValidUtil.maxLength(3)],
    docNm: [ValidUtil.required, ValidUtil.maxLength(300)],
    bfhnVrfcYn: [ValidUtil.required, ValidUtil.maxLength(1)]
  };
}
