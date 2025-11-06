import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * !==시스템 LOCK사용자 Vo==!
 *
 * Jeong SeungJin
 */
export class PotSysLockUserVo extends DefaultVo {
  /** Matricule solde !== 공무원번호 ==! */
  public pbsrNo: string;
  /** Code de service !== 조직관리코드 ==! */
  public orgnNm: string;
  /** Code de service !== 조직관리코드 ==! */
  public orgnMgmtCd: string;
  /** Nom de l'employe !== 직원명 ==! */
  public empNm: string;
  /** Entreprise !== 업체명 ==! */
  public coNm: string;
  /** N° de RCCM !== 사업자등록번호 ==! */
  public tin: string;
  /** ID d'utilisateur !== 사용자ID ==! */
  public userId: string;
  /** Nom !== 사용자명 ==! */
  public userNm: string;
  /** Nom de l'organisme !== 기관명 ==! */
  public ittNm: string;
  /** Code d'organisme !== 기관코드 ==! */
  public ittCd: string;
  /** Nom du service !== 부서명 ==! */
  public deptNm: string;
  /** Code de section !== 부서코드 ==! */
  public deptCd: string;
  /** Email !== 이메일 ==! */
  public eml: string;
  /** N° tél. !== 전화번호 ==! */
  public tlphNo: string;
  /**  !== 계정잠김일자 ==! */
  public acctLckedDt: string;
  /**  !== 계정잠김일자 ==! */
  public acctLckedDtFrom: string;
  /**  !== 계정잠김일자 ==! */
  public acctLckedDtTo: string;
  /**  !== 채널구분 ==! */
  public appTp: string;
  /** Nom du résultat !== 결과명 ==! */
  public resultNm: string;

  constructor(){
    super();

    this.pbsrNo = '';
    this.orgnNm = '';
    this.orgnMgmtCd = '';
    this.empNm = '';
    this.coNm = '';
    this.tin = '';
    this.userId = '';
    this.userNm = '';
    this.ittNm = '';
    this.ittCd = '';
    this.deptNm = '';
    this.deptCd = '';
    this.eml = '';
    this.tlphNo = '';
    this.acctLckedDt = '';
    this.acctLckedDtFrom = '';
    this.acctLckedDtTo = '';
    this.appTp = '';
    this.resultNm = '';
  }

  public searchValid = {
    acctLckedDtFrom: [ValidUtil.equalLength(10)],
    acctLckedDtTo: [ValidUtil.equalLength(10)]
  };
}
