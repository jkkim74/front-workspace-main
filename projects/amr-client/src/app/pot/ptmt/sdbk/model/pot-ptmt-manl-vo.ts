import { CmmLangVo, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { CmmUploadInf } from 'cmm-lib';

/**
 * 번역필요
 * !==도움말 관리 조회 Vo==!
 *
 * Lee HyoEun
 */
export class PotPtmtManlVo extends DefaultVo {

  /**	ID d'écran !==화면 ID==! */
  public scrnId: string;
  /** Nom de l'ecran !== 화면명 ==! */
  public scrnNm: string;
  /** Code de classification des programmes d'appli !==응용분류코드==! */
  public appClsfCd: string;
  /** Code de domaine de travail !== 업무분류코드 ==! */
  public bsopClsfCd: string;
  /**		ID du fichier manuel !==매뉴얼 ID==! */
  public manlFileId: string;
  /** Utilise ON !== 사용여부 ==! */
  public useYn: string;
  /**	ID Suppression ON !==삭제여부==! */
  public delYn: string;
  /**  !==매뉴얼게시여부==! */
  public manlBltnYn: string;
  /** ID du premier enregistrant  !== 최초등록자ID ==! */
  public frstRegstId: string;
  /** Date et heure de premier enregistrement !== 최초등록일시 ==! */
  public frstRgsrDttm: string;
  /** ID du modificateur final !== 최종변경자ID ==! */
  public lastChprId: string;
  /** Date et heure de modification finale !== 최종변경일시 ==! */
  public lastChgDttm: string;
  /** !==영어 매뉴얼==! */
  public manlEn: string;
  /** !==프랑스어 매뉴얼==! */
  public manlFr: string;
  /** !==한국어 매뉴얼==! */
  public manlKo: string;

  /** !==메뉴얼 언어별 목록==! */
  public langList: Array<CmmLangVo>;

  public fileList: Array<any>;

  public fileListFr: CmmUploadInf[];
  public fileListEn: CmmUploadInf[];
  public fileListKo: CmmUploadInf[];

  constructor(){
    super();

    this.scrnId = '';
    this.scrnNm = '';
    this.appClsfCd = '';
    this.bsopClsfCd = '';
    this.langCd = '';
    this.manlEn = '';
    this.manlFr = '';
    this.manlKo = '';
    this.useYn = '';
    this.delYn = '';
    this.manlBltnYn = 'N';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.langList = new Array<CmmLangVo>();
    this.fileList = [];
    this.fileListFr = [];
    this.fileListEn = [];
    this.fileListKo = [];
  }

  public searchValid = {
    appClsfCd: ValidUtil.maxLength(17),
    scrnId: ValidUtil.maxLength(17),
    scrnNm: ValidUtil.maxLength(150)
  };

  public inputValid = {
    appClsfCd: ValidUtil.maxLength(17),
    scrnId: ValidUtil.maxLength(17),
    scrnNm: ValidUtil.maxLength(150),
    manlBltnYn: ValidUtil.maxLength(2)
  };
}
