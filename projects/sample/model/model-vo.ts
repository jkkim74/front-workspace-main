import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ModelVo extends DefaultVo {

  /** 그리드 선택 */
  public chkSel: boolean;
  /** 아이템 번호 */
  public itemNo: string;
  /** 모델 번호 */
  public modelNo: string;
  /** 모델/규격명 */
  public modelNm: string;
  /** 성분 */
  public cmpNm: string;
  /** 수량 */
  public qnt: number;
  /** 측정단위 */
  public measureUnit: string;
  /** 단위가격 */
  public unitPrcAmt: number;
  /** 아이템 인보이스 가격 */
  public itemInvAmt: number;
  /** 삭제여부 */
  public delYn: string;
  /** 등록일시 */
  public frstRegistPnttm: string;
  /** 등록자 */
  public frstRegisterId: string;
  /** 변경일시 */
  public lastUpdtPnttm: string;
  /** 변경자 */
  public lastUpdusrId: string;

  constructor(){
    super();

    this.chkSel = false;
    this.itemNo = '';
    this.modelNo = '';
    this.modelNm = '';
    this.cmpNm = '';
    this.qnt = 0;
    this.measureUnit = '';
    this.unitPrcAmt = 0;
    this.itemInvAmt = 0;
    this.delYn = 'N';
    this.frstRegistPnttm = '';
    this.frstRegisterId = '';
    this.lastUpdtPnttm = '';
    this.lastUpdusrId = '';
  }

  public inputValid = {
    itemNo : [ValidUtil.required, ValidUtil.isNumber],
    modelNo : [ValidUtil.required, ValidUtil.isNumber],
    modelNm: [ValidUtil.required],
    delYn: ValidUtil.equalString('Y, N')
  };
}
