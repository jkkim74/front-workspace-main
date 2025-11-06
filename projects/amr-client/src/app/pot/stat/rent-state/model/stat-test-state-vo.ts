import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';
import { Timestamp } from 'rxjs';
import internal from 'stream';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class StatTestStateVo extends DefaultVo {

  public list: string[] =[];
  public key: string;
  public year: string;   
	public	moveM: string;
	public	workM: string;
	public	group: string;
	public	rentlOffCd: string;
	private	kam_c: number;
	private	kam_s: number;
	private	ge_c: number;
	private	ge_s: number;
	private	bo_c: number;
	private	bo_s: number;
	private	yo_c: number;
	private	yo_s: number;
	private	mu_c: number;
	private	mu_s: number;
	private	yu_c: number;
	private	yu_s: number;
	private	en_c: number;
	private	en_s: number;
	private	ji_c: number;
	private	ji_s: number;
	private	po_c: number;
	private	po_s: number;
	private	ho_c: number;
	private	ho_s: number;
	private	he_c: number;
	private	he_s: number;
	private	hy_c: number;
	private	hy_s: number;
	private	ha_c: number;
	private	ha_s: number;
	private	sa_c: number;
	private	sa_s: number;
	private	other_c: number;
	private	other_s: number;
  public selectDt : string;
  public yearinput : string;
  public dtSeconds : string;
  public dateType: string;
  public type: number;

  /** 첨부파일 목록 */
  public fileList: CmmUploadInf[];
  public fileList2: CmmUploadInf[];

  /** 최초등록자ID **/
  public frstRegstId: string;
  /** 최초등록일시 **/
  public frstRgsrDttm: string;
  /** 최종변경자ID **/
  public lastChprId: string;
  /** 최종변경일시 **/
  public lastChgDttm: string;


  constructor(){
    super();

  this.list = [];
  this.key = '';
  this.year = '';
  this.moveM = '';
  this.workM = '';
  this.group = '';
  this.kam_c = 0;
  this.kam_s = 0;
  this.ge_c = 0;
  this.ge_s = 0;
  this.bo_c = 0;
  this.bo_s = 0;
  this.yo_c = 0;
  this.yo_s = 0;
  this.mu_c = 0;
  this.mu_s = 0;
  this.yu_c = 0;
  this.yu_s = 0;
  this.en_c = 0;
  this.en_s = 0;
  this.ji_c = 0;
  this.ji_s = 0;
  this.po_c = 0;
  this.po_s = 0;
  this.ho_c = 0;
  this.ho_s = 0;
  this.he_c = 0;
  this.he_s = 0;
  this.hy_c = 0;
  this.hy_s = 0;
  this.ha_c = 0;
  this.ha_s = 0;
  this.sa_c = 0;
  this.sa_s = 0;
  this.other_c = 0;
  this.other_s = 0;
  this.yearinput = '';
  this.dtSeconds = '';
  this.dateType = '';
  this.type = 0;


  this.selectDt = '';

  this.frstRegstId = '';
  this.frstRgsrDttm = '';
  this.lastChprId = '';
  this.lastChgDttm = '';
  }

  public searchValid = {
    // trnTitleNm: ValidUtil.maxLength(300),
    // trnTrsYr: ValidUtil.maxLength(300),
    // trnCrsCd: ValidUtil.maxLength(300),
    // trnSttCd: ValidUtil.maxLength(300),
  };

  public inputValid = {
    // trnCrsCd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnTrsYr: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnCrsTm: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnTitleNm: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnSttCd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // trnEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // effStrYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
    // effEndYmd: [ValidUtil.required, ValidUtil.maxLength(300)],
  };
}
