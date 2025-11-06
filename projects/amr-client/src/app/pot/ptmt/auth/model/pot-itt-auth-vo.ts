import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 기관관리
 *
 * Lyu hyunju
 */
export class PotIttAuthVo extends DefaultVo {

 /**기관ID */
 public ittCd: string;
 /** 역할ID */
 public roleId: string;
 /** 조직관리코드 */
 public orgnMgmtCd: string;
 /** 권한등록일자 */
 public authRgsrDt: string;
 /** 사용여부 */
 public useYn: string;
 /** 삭제여부 */
 public delYn: string;
 /** 권한부여코드 */
 public authAthzCd: string;
 /** 응용분류코드 */
 public appClsfCd: string;
 /** 업무분류코드 */
 public bsopClsfCd: string;
 /** 역할명 */
 public roleNm: string;

 constructor(){
   super();
   
   this.ittCd = '';
   this.roleId = '';
   this.orgnMgmtCd = '';
   this.authRgsrDt = '';
   this.useYn = '';
   this.delYn = '';
   this.appClsfCd = '';
   this.bsopClsfCd = '';
   this.roleNm = '';
   this.authAthzCd = '';
 }

public searchValid = {
  appClsfCd:   ValidUtil.required
};

}
