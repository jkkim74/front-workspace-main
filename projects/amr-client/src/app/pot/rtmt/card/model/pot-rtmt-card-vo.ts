import { CmmUploadInf } from 'cmm-lib';
import { DefaultVo } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 게시판 조회 Vo
 *
 * jsj
 */
export class PotRtmtCardVo extends DefaultVo {

  public cardTransSeq: number; // 카드처리 트랜잭션 seq
  public rcptSeq: number; // 임대예약 접수번호
  public reqTpFlag: string; // 전문구분 D1: 승인, D4: 취소
  public payAmt: number; // 결제금액
  public rspDate: string; // 승인일시 (YYMMDDhhmmssN)
  public approvalNo: string; // 승인번호
  public txnId: string; // 거래 ID
  public cardCmpy: string; // 발급사명
  public acqrCmpy: string; // 매입사명
  public reqInvce: string; // 요청전문
  public rspInvce: string; // 결과전문
  public delYn: string; // 삭제 여부

  // TbPotRece
  public rentBgnYmd: string; // 대여 시작일
  public rentEndYmd: string; // 대여 종료일
  public rentlAmtTotal: number; // 총 대여 금액
  public recePayAmt: number; // 수납 결제 금액
  public mbrNm: string; // 회원 이름
  public mchnId: number; // 기계 ID
  public rentlOffCd: string; // 사업소
  public mbrId: string; // 사업소

  // TbPotMchn
  public mchnCd: string; // 기계 코드
  public mchnGrpNm: string; // 기계 그룹명
  public mchnDtlNm: string; // 기계 상세명

  public cardTransSeqBefore: number // 이전 카드 idx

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

    this.cardTransSeq = 0;
    this.rcptSeq = 0;
    this.reqTpFlag = '';
    this.payAmt = 0;
    this.rspDate = '';
    this.approvalNo = '';
    this.txnId = '';
    this.cardCmpy = '';
    this.acqrCmpy = '';
    this.reqInvce = '';
    this.rspInvce = '';
    this.delYn = '';

    this.rentBgnYmd = '';
    this.rentEndYmd = '';
    this.rentlAmtTotal = 0;
    this.recePayAmt = 0;
    this.mbrNm = '';
    this.mchnId = 0;
    this.rentlOffCd = '';
    this.mbrId = '';

    this.mchnCd = '';
    this.mchnGrpNm = '';
    this.mchnDtlNm = '';
  }

  public searchValid = {
  };

  public inputValid = {
  };
}
