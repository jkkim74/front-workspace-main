import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 도시코드(미사용)
 */
export class ComCityCdVo extends DefaultVo {
/** 국가코드 */
public cntyCd: string;
/** 도시코드 */
public cityCd: string;
/** 도시명 */
public cityNm: string;
/** 도시코드상태코드 */
public cityCdSttsCd: string;
/** IATA코드 */
public iataCd: string;
/** 좌표1 */
public cdnt1: string;
/** 좌표2 */
public cdnt2: string;
/** 삭제여부 */
public del_yn: string;
/** 최초등록자ID */
public frst_regst_id: string;
/** 최종변경자ID */
public last_chpr_id: string;
/** 체크박스 */
public chkSel: boolean;
/** 최초체크 */
public frstChk: string;
/** inputCds */
public inputCds: string;
/** locale */
public locale: string;

  constructor(){
    super();

    this.cntyCd = '';
    this.cityCd = '';
    this.cityNm = '';
    this.cityCdSttsCd = '';
    this.iataCd = '';
    this.cdnt1 = '';
    this.cdnt2 = '';
    this.del_yn = '';
    this.frst_regst_id = '';
    this.last_chpr_id = '';
    this.chkSel = false;
    this.frstChk = 'on';
    this.inputCds = '';
    this.locale = '';
  }
}
