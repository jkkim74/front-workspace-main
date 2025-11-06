import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * !==문서처리상태 Vo==!
 *
 * Jeong SeungJin
 */
export class PotDocPrcsSttsVo extends DefaultVo {
  /** 번역필요 !== 그리드체크여부 ==! */
  public chkSel: boolean;
  /** 번역필요 !== TX 아이디 ==! */
  public mStxid: string;
  /** 번역필요 !== 문서표준 ==! */
  public mSstandard: string;
  /** 번역필요 !== 표준버전 ==! */
  public mSstdver: string;
  /** 번역필요 !== 표준릴리즈 ==! */
  public mSstdrel: string;
  /** 번역필요 !== 문서명 ==! */
  public mSdocname: string;
  /** 번역필요 !== 문서번호 ==! */
  public mSdockey: string;
  /** 번역필요 !== 송신TP ==! */
  public mSsndrtpcode: string;
  /** 번역필요 !== 수신TP ==! */
  public mSrcvrtpcode: string;
  /** 번역필요 !== 파일명 ==! */
  public mSfilename: string;
  /** 번역필요 !== 변환상태 ==! */
  public mStxstatus: string;
  /** 번역필요 !== 생성시간 ==! */
  public mDctimeFrom: string;
  /** 번역필요 !== 생성시간 ==! */
  public mDctimeTo: string;
  /** 번역필요 !== 생성시간 ==! */
  public mDctime: string;
  /** 번역필요 !== 송신시간 ==! */
  public mDsendtime: string;
  /** 번역필요 !== 파일크기 ==! */
  public mNsize: number;
  /** 번역필요 !== 송신메시지ID ==! */
  public mSappsendmsgid: string;
  /** 번역필요 !== 수신메시지ID ==! */
  public mSapprecvmsgid: string;
  /** 번역필요 !== FROM TX ID ==! */
  public mSfromtxid: string;
  /** 번역필요 !== TO TX ID ==! */
  public mStotxid: string;
  /** 번역필요 !== ENV 여부 ==! */
  public mBenv: string;
  /** 번역필요 !== 변환결과 ==! */
  public mBtxresult: string;
  /** 번역필요 !== 송신결과 ==! */
  public mBsendresult: string;
  /** 번역필요 !== FROM ENV ID ==! */
  public mSfromenvid: string;
  /** 번역필요 !== TO ENV ID ==! */
  public mStoenvid: string;
  /** 번역필요 !== 송수신파일명 ==! */
  public mScomfilename: string;
  /** 번역필요 !== 'F' 결과 ==! */
  public mSresult: string;
  /** 번역필요 !== 설명 ==! */
  public mSdesc: string;
  /** 번역필요 !== RESERVED1 ==! */
  public mSrsv1: string;
  /** 번역필요 !== RESERVED2 ==! */
  public mSrsv2: string;
  /** 번역필요 !== RESERVED3 ==! */
  public mSrsv3: string;
  /** 번역필요 !== RESERVED4 ==! */
  public mSrsv4: string;
  /** 번역필요 !== RESERVED5 ==! */
  public mSrsv5: string;
  /** 번역필요 !== RESERVED6 ==! */
  public mSrsv6: string;
  /** 번역필요 !== RESERVED7 ==! */
  public mSrsv7: string;
  /** 번역필요 !== RESERVED8 ==! */
  public mSrsv8: string;
  /** 번역필요 !== RESERVED9 ==! */
  public mSrsv9: string;
  /** 번역필요 !== RESERVED10 ==! */
  public mSrsv10: string;
  /** 번역필요 !== M_SRSVLONG ==! */
  public mSrsvlong: string;
  /** 번역필요 !== 문서코드 ==! */
  public mSdoccode: string;
  /** 번역필요 !== 메시지타입 ==! */
  public mSmsgfunctioncode: string;
  /** 번역필요 !== ENV CTRL일련번호 ==! */
  public mSenvctrlno: string;
  /** 번역필요 !== 생성자 ==! */
  public mScreator: string;
  /** 번역필요 !== 송신어플리케이션 ==! */
  public mSsendapp: string;
  /** 번역필요 !== 수신어플리케이션 ==! */
  public mSrecvapp: string;
  /** 번역필요 !== 작업단위 ID ==! */
  public mSjobid: string;
  /** 번역필요 !== EDI CTRL일련번호 ==! */
  public mSedicontrolno: string;
  /** 번역필요 !== IP ==! */
  public mSip: string;
  /** 번역필요 !== 메시지ID ==! */
  public mSmessageid: string;
  /** 번역필요 !== VENDER ID ==! */
  public mSvenderid: string;
  /** 번역필요 !== NTOSIZE ==! */
  public mNtosize: number;
  /** 번역필요 !== 큐 이름 ==! */
  public mSqueuename: string;
  /** 번역필요 !== 전송타입 ==! */
  public mScommtype: string;
  /** 번역필요 !== CUPIACIS1 ==! */
  public mScupiacis1: string;
  /** 번역필요 !== CUPIACIS2 ==! */
  public mScupiacis2: string;

  /** 번역필요 !== 디렉토리(YYYYMMDD) ==! */
	public  fromDir: string;
	/** 번역필요 !== 디렉토리(YYYYMMDD) ==! */
  public  toDir: string;

  /**  !== 선택파일구분 ==! */
  public  selFileTy: string;
  /**  !== 파일내용 ==! */
  public  fileCntn: string;
  

  constructor(){
    super();
    this.selFileTy = '';
    this.fileCntn = '';
    this.fromDir = '';
    this.toDir = '';
    this.chkSel = false;
    this.mStxid = '';
    this.mSstandard = '';
    this.mSstdver = '';
    this.mSstdrel = '';
    this.mSdocname = '';
    this.mSdockey = '';
    this.mSsndrtpcode = '';
    this.mSrcvrtpcode = '';
    this.mSfilename = '';
    this.mStxstatus = '';
    this.mDctimeFrom = '';
    this.mDctimeTo = '';
    this.mDctime = '';
    this.mDsendtime = '';
    this.mNsize = null;
    this.mSappsendmsgid = '';
    this.mSapprecvmsgid = '';
    this.mSfromtxid = '';
    this.mStotxid = '';
    this.mBenv = '';
    this.mBtxresult = '';
    this.mBsendresult = '';
    this.mSfromenvid = '';
    this.mStoenvid = '';
    this.mScomfilename = '';
    this.mSresult = '';
    this.mSdesc = '';
    this.mSrsv1 = '';
    this.mSrsv2 = '';
    this.mSrsv3 = '';
    this.mSrsv4 = '';
    this.mSrsv5 = '';
    this.mSrsv6 = '';
    this.mSrsv7 = '';
    this.mSrsv8 = '';
    this.mSrsv9 = '';
    this.mSrsv10 = '';
    this.mSrsvlong = '';
    this.mSdoccode = '';
    this.mSmsgfunctioncode = '';
    this.mSenvctrlno = '';
    this.mScreator = '';
    this.mSsendapp = '';
    this.mSrecvapp = '';
    this.mSjobid = '';
    this.mSedicontrolno = '';
    this.mSip = '';
    this.mSmessageid = '';
    this.mSvenderid = '';
    this.mNtosize = null;
    this.mSqueuename = '';
    this.mScommtype = '';
    this.mScupiacis1 = '';
    this.mScupiacis2 = '';
  }

  public searchValid = {
    mSdocname: ValidUtil.byteMax(80),
    mSdockey: ValidUtil.byteMax(50),
    mSdoccode: ValidUtil.byteMax(10),
    mSrcvrtpcode: ValidUtil.byteMax(50),
    mSsndrtpcode: ValidUtil.byteMax(50),
    mBsendresult: ValidUtil.maxLength(1),
    mStxstatus: ValidUtil.maxLength(2),
  };
}
