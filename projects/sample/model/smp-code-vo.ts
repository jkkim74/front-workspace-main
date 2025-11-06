import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { CmmUploadInf } from 'cmm-lib';

/**
 * Recherche de code commune Vo <= Vo주석은 프랑스어, 한글 병기합니다.(번역의뢰대상 아님)
 * !==공통코드 조회 Vo==!  <= 한글은 무조건 !==한글==!로 감싸주셔야 합니다.
 *
 * Jeong SeungJin <= Vo주석에는 담당자명을 영어로 기재하되, 이력은 기재하지 않습니다.
 */
export class SmpCodeVo extends DefaultVo {

  public chkSel: boolean;
  /** Code ID !==코드ID==! <= 속성주석은 프랑스어, 한글 병기(번역의뢰대상 아님) */
  public comnCd: string;
  /** Nom d'identifiant de code !==코드아이디명==! */
  public comnCdNm: string;
  /** 코드아이디설명 */
  public cdDesc: string;
  /** CL코드(코드분류) */
  public bsopClsfCd: string;
  /** 상위코드 */
  public uprComnCd: string;
  /** 외부제공여부 */
  public xtrnOfrYn: string;
  /** 사용여부 */
  public useYn: string;
  /** 첨부파일 번호 */
  public atchFileId: string;
  /** 등록일시 */
  public frstRgsrDttm: string;
  /** 등록자 */
  public frstRegstId: string;
  /** 변경일시 */
  public lastChgDttm: string;
  /** 변경자 */
  public lastChprId: string;

  public fileList: CmmUploadInf[];

  public testCheck: Array<string>;
  public dynamicData: Array<any>;
  public bizValidScript: string;
  public itemList: Array<any>;

  constructor(){
    super();

    this.chkSel = false;
    this.comnCd = '';
    this.comnCdNm = '';
    this.cdDesc = '';
    this.bsopClsfCd = '';
    this.uprComnCd = '';
    this.xtrnOfrYn = '';
    this.useYn = 'N';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';
    this.atchFileId = '';
    this.fileList = [];
    this.testCheck = [];
    this.dynamicData = [];
    this.bizValidScript = '';
    this.itemList = [];
  }

  public searchValid = {
    searchKeywordFrom : ValidUtil.required,
    searchKeywordTo : ValidUtil.required,
    comnCd: [ValidUtil.minLength(8), ValidUtil.maxLength(8)],
    comnCdNm: ValidUtil.maxLength(30)
  };

  public inputValid = {
    comnCd : [ValidUtil.required, ValidUtil.minLength(8), ValidUtil.maxLength(8)],
    comnCdNm: [ValidUtil.required, ValidUtil.maxLength(30)],
    cdDesc: ValidUtil.maxLength(100),
    bsopClsfCd: ValidUtil.maxLength(3),
    useYn: ValidUtil.maxLength(1)
  };
}
