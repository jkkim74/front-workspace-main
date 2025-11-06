import { CmmUploadInf, DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class PotMbmtMemberVo extends DefaultVo {

  public chkSel: boolean;
  public ycgNo: number;
  public userId: string;
  public admDongNm: string;
  public brthYmd: string;
  public celPhFst: string;
  public celPhLst: string;
  public celPhMdl: string;
  public emlAddr: string;
  public frmLndAddr: string;
  public gndrCd: string;
  public lotNoAddr: string;
  public mbrLvlCd: string;
  public phNoFst: string;
  public phNoLst: string;
  public phNoMdl: string;
  public pwd: string;
  public pwd1: string;
  public pwd2: string;
  public rentlOffCd: string;
  public roadNoAddr: string;
  public siteTpCd: string;
  public userDesc: string;
  public userNm: string;
  public userSttsCd: string;
  public widrwDt: string;
  public widrwRsn: string;
  public widrwYn: string;
  public zipCode: string;
  public frstRegstId: string;
  public frstRgsrDttm: string;
  public lastChprId: string;
  public lastChgDttm: string;
  public phoneNumber: string;
  public mobileNumber: string;
  public phoneMobileNumber: string;
  public mbspProfAtchFileId: string;
  public dtlAddr: string;
  public insrProfAtchFileId: string;
  public userSign: string;
  /** 첨부파일 목록 */
  public fileList: CmmUploadInf[];
  public fileList2: CmmUploadInf[];

  constructor(){
    super();

    this.chkSel = false;
    this.ycgNo = 0;
    this.userId = '';
    this.admDongNm = '';
    this.brthYmd = '';
    this.celPhFst = '';
    this.celPhLst = '';
    this.celPhMdl = '';
    this.emlAddr = '';
    this.frmLndAddr = '';
    this.gndrCd = '';
    this.lotNoAddr = '';
    this.mbrLvlCd = '';
    this.phNoFst = '';
    this.phNoLst = '';
    this.phNoMdl = '';
    this.pwd = '';
    this.pwd1 = '';
    this.pwd2 = '';
    this.rentlOffCd = '';
    this.roadNoAddr = '';
    this.siteTpCd = '';
    this.userDesc = '';
    this.userNm = '';
    this.userSttsCd = '';
    this.widrwDt = '';
    this.widrwRsn = '';
    this.widrwYn = '';
    this.zipCode = '';
    this.frstRegstId = '';
    this.frstRgsrDttm = '';
    this.lastChprId = '';
    this.lastChgDttm = '';
    this.phoneNumber = '';
    this.mobileNumber = '';
    this.phoneMobileNumber = '';
    this.mbspProfAtchFileId = '';
    this.dtlAddr = '';
    this.insrProfAtchFileId = '';
    this.fileList = [];
  }

  public searchValid = {
    userId: [ValidUtil.byteMax(50)],
    userNm: [ValidUtil.byteMax(50)],
    phoneMobileNumber: ValidUtil.isNumber,
  };

  public inputValid = {
    userId: [ValidUtil.required, ValidUtil.byteMax(20)],
    userNm: [ValidUtil.required, ValidUtil.byteMax(20), ValidUtil.minLength(2)],
    brthYmd: [ValidUtil.required, ValidUtil.maxLength(4), ValidUtil.minLength(4)],
    // zipCode: [ValidUtil.required],

    // pwd1: [ValidUtil.required],
    // pwd2: [ValidUtil.required],
    mobileNumber: ValidUtil.telNumber, 
    phoneNumber: ValidUtil.telNumber,
    emlAddr: ValidUtil.email,
  };
}
