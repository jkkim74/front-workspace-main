import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * Password Change Vo
 *
 * Jeong SeungJin
 */
export class PotPwdchngVo extends DefaultVo {
  /** 사용자ID */
  public userId: string;
  /** e-mail */
  public eml: string;
  /** 기존비밀번호 */
  public oldPwd: string;
  /** 신규비밀번호 */
  public newPwd: string;
  /** 신규비밀번호확인 */
  public newPwdConf: string;
  /** 비밀번호 */
  public pwd: string;

  constructor(){
    super();
    this.userId = '';
    this.eml = '';
    this.oldPwd = '';
    this.newPwd = '';
    this.newPwdConf = '';
    this.pwd = '';
  }

  public inputValid = {
    oldPwd : ValidUtil.required,
    newPwd : [ValidUtil.required, ValidUtil.maxLength(15)],
    newPwdConf: [ValidUtil.required, ValidUtil.maxLength(15)],
    eml: [ValidUtil.email, ValidUtil.maxLength(50)]
  };
}
