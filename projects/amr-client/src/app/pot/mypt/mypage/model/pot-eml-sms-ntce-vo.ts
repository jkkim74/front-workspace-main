import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 알림 Vo (E-mail/SMS 수신내역)
 *
 * Jeong SeungJin
 */
export class PotEmlSmsNtceVo extends DefaultVo{
  /** 사용자ID */
  public userId: string;
  /** 알림일련번호 */
  public ntceSrno: number;
  /** 알림수단코드 */
  public ntceMethCd: string;
  /** 알림제목 */
  public ntceTtle: string;
  /** 알림내용 */
  public ntceCn: string;
  /** 알림일시 */
  public ntceDttm: string;
  /** 발송자명 */
  public sndrNm: string;
  /** 발송자부서코드 */
  public sndrDeptCd: string;
  /** 발송자 e-mail */
  public sndrEml: string;
  /** 발송자전화번호 */
  public sndrTlphNo: string;
  /** 알림서비스연계번호 */
  public ntceSrvcCnttNo: string;
  /** 알림확인여부 */
  public ntceCfrmYn: string;
  /** 최초등록자ID */
  public frstRegstId: string;
  /** 최초등록일시 */
  public frstRgsrDttm: string;
  /** 최종변경자ID */
  public lastChprId: string;
  /** 최종변경일시 */
  public lastChgDttm: string;
  /** mail수신여부 */
  public emlRcpnYn: string;
  /** sms수신여부 */
  public smsRcpnYn: string;


  /** E-mail !==e-mail==! */
  public eml: string;
  /** N° téléphone du portable !==휴대전화==! */
  public moblNo: string;
  /** Consultation de la navigation O/N !==내비게이션조회여부==! */
  public navbarYn: string;
  /** ID du message d'alerte !==알림메시지ID==! */
  public ntceMsgId: string;
  /** Nom du message d'alerte !==알림메시지명==! */
  public ntceMsgNm: string;
  /** Code de catégorie d'alerte !==알림구분코드==! */
  public ntceTpCd: string;
  /** Nom du code de méthode d'alarme !==알림수단코드명==! */
  public ntceMethCdNm: string;
  /** 알림일자 */
  public ntceDt: string;

  constructor(){
      super();
      this.userId = '';
      this.ntceSrno = 0;
      this.ntceMethCd = '';
      this.ntceMethCdNm = '';
      this.ntceTtle = '';
      this.ntceCn = '';
      this.ntceDt = '';
      this.ntceDttm = '';
      this.eml = '';
      this.emlRcpnYn = '';
      this.moblNo = '';
      this.smsRcpnYn = '';
      this.sndrNm = '';
      this.sndrDeptCd = '';
      this.sndrEml = '';
      this.sndrTlphNo = '';
      this.ntceSrvcCnttNo = '';
      this.ntceCfrmYn = '';
      this.frstRegstId = '';
      this.frstRgsrDttm = '';
      this.lastChprId = '';
      this.lastChgDttm = '';
      this.navbarYn = '';
      this.ntceMsgId = '';
      this.ntceMsgNm = '';
      this.ntceTpCd = '';
  }

  public searchValid = {
    searchKeywordFrom : ValidUtil.required,
    searchKeywordTo : ValidUtil.required
  };

  public inputValid = {
    eml : [ValidUtil.required, ValidUtil.maxLength(50), ValidUtil.email],
    moblNo: [ValidUtil.required, ValidUtil.maxLength(15)]
  };

  public emlRcpnValid = {

  };
  public smsRcpnValid = {

  };
}
