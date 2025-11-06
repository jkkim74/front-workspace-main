import { DefaultVo } from './DefaultVo';
import { ValidUtil } from '../utils/ValidUtil';
import { CmmUploadInf } from './cmm-upload-inf';

/**
 * Recherche de code commune Vo
 * !==공통코드 조회 Vo==!
 *
 * Jeong SeungJin
 */
export class CmmCodeVo extends DefaultVo {

  /** Code ID !==코드ID==! */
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
  /** 첨부파일 ID */
  public atchFileId: string;
  /** 등록일시 */
  public frstRgsrDttm: string;
  /** 등록자 */
  public frstRegstId: string;
  /** 변경일시 */
  public lastChgDttm: string;
  /** 변경자 */
  public lastChprId: string;
  /** locale */
  public locale: string;

  public fileList: CmmUploadInf[];

  constructor(){
    super();

    this.comnCd = '';
    this.comnCdNm = '';
    this.cdDesc = '';
    this.bsopClsfCd = '';
    this.uprComnCd = '';
    this.xtrnOfrYn = '';
    this.useYn = '';
    this.frstRgsrDttm = '';
    this.frstRegstId = '';
    this.lastChgDttm = '';
    this.lastChprId = '';
    this.locale = '';
    this.atchFileId = '';
    this.fileList = [];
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
