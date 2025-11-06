import { RoleVo } from './role-vo';
/**
 * 로그인 사용자 정보 Vo
 *
 * 신진엽
 */
export declare class LoginUserInfoVo {
    /** 사용자ID */
    userId: string;
    /** 사용자명 */
    userNm: string;
    /** 주민등록번호 */
    inhbRgsrNo: string;
    /** 비밀번호 */
    pwd: string;
    /** E-mail */
    eml: string;
    /** 사용자구분코드 */
    userTpCd: string;
    /** 휴대전화번호 */
    moblNo: string;
    /** 부서전화번호 */
    deptTlphNo: string;
    /** 기관코드 */
    ittCd: string;
    /** 기관유형코드 */
    ittTpCd: string;
    /** 기관명 */
    ittNm: string;
    /** 조직관리코드 */
    orgnMgmtCd: string;
    /** 조직코드 */
    orgnCd: string;
    /** 조직명==! */
    orgnNm: string;
    /** 상위부서코드 */
    uprOrgnCd: string;
    /** 사용자IP */
    userIp: string;
    /** 성별 */
    gndrCd: string;
    /** 은행코드 */
    bnkCd: string;
    /** 기관상태 */
    ittSttsCd: string;
    /** 권한List */
    roleList: Array<RoleVo>;
    /** 관리자ID */
    mngrId: string;
    /** 관리자로그인여부 */
    mngrLgnYn: string;
    constructor();
    pwdCfrmValid: {
        pwd: import("@angular/forms").ValidatorFn[];
    };
}
