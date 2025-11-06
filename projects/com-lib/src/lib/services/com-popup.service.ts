import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { CmmDetailCodeVo, CmmGatewayService, ItemInf } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { LocaleConstants } from 'cmm-lib';

import { ComBnkBrnkCdVo } from '../model/com-bnk-brnk-cd-vo';
import { ComBnkCdVo } from '../model/com-bnk-cd-vo';
import { ComBtchmgmtSchdVo } from './../model/com-btchmgmt-schd-vo';
import { ComBtchmgmtVo } from './../model/com-btchmgmt-vo';
import { ComCntyCdLangVo } from './../model/com-cnty-cd-lang-vo';
import { ComCoDclrCdVo } from '../model/com-co-dclr-cd-vo';
import { ComCoUserVo } from '../model/com-co-user-vo';
import { ComCoVo } from '../model/com-co-vo';
import { ComCurrCdVo } from './../model/com-curr-cd-vo';

import { ComElctRcveVo } from '../model/com-elct-rcve-vo';
import { ComEmpInfoVo } from './../model/com-emp-info-vo';
import { ComFxrtVo } from '../model/com-fxrt-vo';
import { ComHsCdVo } from './../model/com-hscd-vo';
import { ComIttUserVo } from '../model/com-itt-user-vo';
import { ComIttVo } from '../model/com-itt-vo';
import { ComOrgnInfoVo } from '../model/com-orgn-info-vo';
import { ComRegnCdVo } from '../model/com-regn-cd-vo';
import { ComWrhsVo } from '../model/com-wrhs-vo';
import { ComTinVo } from '../model/com-tin-vo';
import { ComVhclMnurCdVo } from '../model/com-vhcl-mnur-cd-vo';
import { ComVhclMdlCdVo } from '../model/com-vhcl-mdl-cd-vo';
import { ComBaseInfoExcelVo } from '../model/com-baseinfo-excel-vo';
import { ComRoleVo } from '../model/com-role-vo';
import { ComScrnIdVo } from '../model/com-scrn-id-vo';
import { ComCntyittVo } from '../model/com-cntyitt-vo';
import { ComCntrScnImgeVo } from '../model/com-cntr-scn-imge-vo';
import { ComOvbcVo } from '../model/com-ovbc-vo';
import { ComIttOrgnVo } from '../model/com-itt-orgn-vo';
import { ComLblVo } from '../model/com-lbl-vo';
import { ComDocCdVo } from '../model/com-doc-cd-vo';
import { ComDocColVo } from '../model/com-doc-col-vo';
import { ComMemberVo } from '../model/com-member-vo';

@Injectable({
  providedIn: 'root'
})
export class ComPopupService {

  public hsList: Map<string, any> = new Map<string, any>();

  constructor(
    public cmmGateway: CmmGatewayService,
    private cmmCodeService: CmmCodeService
  ) { }

  /**
   * 코드상세 팝업 목록 조회
   */
  public selectCodeDetlPopList(searchVo: CmmDetailCodeVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCodeDetlPopList_ex.do', searchVo);
  }

  /**
   * 코드유효값명 조회
   */
  public selectCdVdvalNm(searchVo: CmmDetailCodeVo){
    const codeList = this.cmmCodeService.codeList.get(searchVo.comnCd);
    if(searchVo.locale !== 'all' && codeList){
      const item: ItemInf = codeList.find(item => item.item === searchVo.cdVdval);
      if(item){
        return new Observable((observer)=>{
          observer.next({cdVdvalNm: item.itemNm});
          observer.complete();
        });
      }
    }
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCdVdvalNm_ex.do', searchVo);
  }



  /**
   * 환율 목록 조회
   */
   public selectFxrtList(searchVo: ComFxrtVo){
    return this.cmmGateway.post('com/popup/selectFxrtPopList.do', searchVo);
  }



  /**
   * 조직 조회
   */
  public selectComOrgnList(searchVo: ComOrgnInfoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComOrgnList_ex.do', searchVo);
  }

  /**
   * 조직정보 조회
   */
   public selectComOrgnInfo(searchVo: ComOrgnInfoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComOrgnInfo_ex.do', searchVo);
  }

  /**
   * 조직명 조회
   */
  public selectComOrgnNm(searchVo: ComOrgnInfoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComOrgnNm_ex.do', searchVo);
  }

  /**
   * 조직 조회(조직구분코드 바인딩)
   */
  public selectComOrgnTpList(searchVo: ComOrgnInfoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComOrgnTpList_ex.do', searchVo);
  }

  /**
   * 조직명 조회(조직구분코드 바인딩)
   */
  public selectComOrgnTpNm(searchVo: ComOrgnInfoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComOrgnTpNm_ex.do', searchVo);
  }

  /**
   * 조직명 조회(조직구분코드 바인딩)
   */
   public selectComOrgnTpAll(searchVo: ComOrgnInfoVo){
    return this.cmmGateway.post('poti/pm/cstm/selectBusiComOrgnTpAll.do', searchVo);
  }

  /**
   * 조직 트리 조회(조직구분코드 바인딩)
   */
  public selectComOrgnTreeList(searchVo: ComOrgnInfoVo){
    return this.cmmGateway.post('com/popup/selectBusiComOrgnTreeList_ex.do', searchVo);
  }

  /**
   * 직원 조회
   */
  public selectComEmpList(searchVo: ComEmpInfoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComEmpList_ex.do', searchVo);
  }

  /**
   * 직원명 조회
   */
  public selectComEmpNm(searchVo: ComEmpInfoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComEmpNm_ex.do', searchVo);
  }

  /**
   * 사용자역할 조회
   */
  public selectRoleList(searchVo: ComRoleVo){
    return this.cmmGateway.post('com/popup/selectRoleList.do', searchVo);
  }

  /**
   * 사업자번호 조회
   */
  public selectTin(searchVo: ComTinVo){
    return this.cmmGateway.post('com/etc/selectTin_ex.do', searchVo);
  }

  /**
   * 업체 조회
   */
  public selectComCoList(searchVo: ComCoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCoList_ex.do', searchVo);
  }

  /**
   * 회원 조회
   */
  public selectComUserList(searchVo: ComMemberVo) {
    // searchVo.locale = LocaleConstants.locale;
    // return this.cmmGateway.post('pot/symt/mbmt/selectMemberList.do', searchVo);
    return this.cmmGateway.post('pot/rtmt/mbmt/selectMemberList.do', searchVo);
  }

  /**
   * 업체명 조회
   */
  public selectComCoNm(searchVo: ComCoVo, spinner = true){
    searchVo.locale = LocaleConstants.locale;
    if(spinner){
      return this.cmmGateway.post('com/popup/selectBusiComCoNm_ex.do', searchVo);
    }else{
      return this.cmmGateway.postNoSpin('com/popup/selectBusiComCoNm_ex.do', searchVo);
    }
  }

  /**
   * 업체 상세 조회
   */
  public selectComCoDetl(searchVo: ComCoVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCoDetl_ex.do', searchVo);
  }

  /**
   * 업체신고코드 조회
   */
  public selectComCoDclrCdList(searchVo: ComCoDclrCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCoDclrCdList_ex.do', searchVo);
  }

  /**
   * 업체신고코드명 조회
   */
  public selectComCoDclrCdNm(searchVo: ComCoDclrCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCoDclrCdNm_ex.do', searchVo);
  }

  /**
   * 업체사용자 조회
   */
  public selectComCoUserList(searchVo: ComCoUserVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCoUserList_ex.do', searchVo);
  }

  /**
   * 업체사용자명 조회
   */
  public selectComCoUserNm(searchVo: ComCoUserVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComCoUserNm_ex.do', searchVo);
  }

  /**
   * 기관 조회
   */
  public selectComIttList(searchVo: ComIttVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComIttList_ex.do', searchVo);
  }

  /**
   * 기관명 조회
   */
  public selectComIttNm(searchVo: ComIttVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComIttNm_ex.do', searchVo);
  }

  /**
   * 기관 부서 조회
   */
  public selectComIttOrgnList(searchVo: ComIttOrgnVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComIttOrgnList_ex.do', searchVo);
  }

  /**
   * 기관 부서명 조회
   */
  public selectComIttOrgnNm(searchVo: ComIttOrgnVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComIttOrgnNm_ex.do', searchVo);
  }

  /**
   * 기관 사용자 조회
   */
  public selectComIttUserList(searchVo: ComIttUserVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComIttUserList_ex.do', searchVo);
  }

  /**
   * 기관 사용자명 조회
   */
  public selectComIttUserNm(searchVo: ComIttUserVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComIttUserNm_ex.do', searchVo);
  }

  /**
   * 국가기관 조회
   */
  public selectCntyittList(searchVo: ComCntyittVo){
    return this.cmmGateway.post('com/popup/selectCntyittList_ex.do', searchVo);
  }

  /**
   * 국가기관명 조회
   */
   public selectCntyittNm(searchVo: ComCntyittVo){
    return this.cmmGateway.post('com/popup/selectCntyittNm_ex.do', searchVo);
  }

  /**
   * hs코드목록 조회: HS설명을 조회하는 용도로 사용되고 있으며 삭제대상으로 봄
   */
  public selectHscdList(searchVo: ComHsCdVo){
    return this.cmmGateway.post('com/popup/selectHscdList.do', searchVo);
  }

  /**
   * HS코드 조회
   */
  public selectComHsCdLangList(searchVo: ComHsCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComHsCdLangList_ex.do', searchVo);
  }

  /**
   * HS코드 설명 조회
   */
  public selectComHsDesc(searchVo: ComHsCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComHsDesc_ex.do', searchVo);
  }

  /**
   * 은행코드 조회
   */
  public selectComBnkCdList(searchVo: ComBnkCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComBnkCdList_ex.do', searchVo);
  }

  /**
   * 은행명 조회
   */
  public selectComBnkNm(searchVo: ComBnkCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComBnkNm_ex.do', searchVo);
  }

  /**
   * 은행지점코드 조회
   */
  public selectComBnkBrnkCdList(searchVo: ComBnkBrnkCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComBnkBrnkCdList_ex.do', searchVo);
  }

  /**
   * 은행지점명 조회
   */
  public selectComBnkBrnkNm(searchVo: ComBnkBrnkCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectBusiComBnkBrnkNm_ex.do', searchVo);
  }

  /**
   * 창고 조회
   */
  public selectComWrhsList(searchVo: ComWrhsVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectComWrhsList_ex.do', searchVo);
  }

  /**
   * 창고명 조회
   */
  public selectComWrhsNm(searchVo: ComWrhsVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectComWrhsNm_ex.do', searchVo);
  }

  /**
   * 차량제조사코드 조회
   */
  public selectComVhclMnurCdList(searchVo: ComVhclMnurCdVo){
    return this.cmmGateway.post('com/popup/selectBusiComVhclMnurCdList_ex.do', searchVo);
  }

  /**
   * 차량제조사명 조회
   */
  public selectComVhclMnurNm(searchVo: ComVhclMnurCdVo){
    return this.cmmGateway.post('com/popup/selectBusiComVhclMnurNm_ex.do', searchVo);
  }

  /**
   * 차량모델코드 조회
   */
  public selectComVhclMdlCdList(searchVo: ComVhclMdlCdVo){
    return this.cmmGateway.post('com/popup/selectBusiComVhclMdlCdList_ex.do', searchVo);
  }

  /**
   * 차량모델명 조회
   */
  public selectComVhclMdlNm(searchVo: ComVhclMdlCdVo){
    return this.cmmGateway.post('com/popup/selectBusiComVhclMdlNm_ex.do', searchVo);
  }

  /**
   * 해외거래처코드 목록조회
   */
  public selectOvrsBucnList(searchVo: ComOvbcVo){
    return this.cmmGateway.post('com/etc/selectListOvrsBucn_ex.do', searchVo);
  }

  /**
   * 컨테이너 스캔 이미지 목록 조회
   */
  public selectComCntrScnImgeList(comCntrScnImgeVo: ComCntrScnImgeVo){
    return this.cmmGateway.post('com/etc/selectComCntrScnImgList.do', comCntrScnImgeVo);
  }

  /**
   * 화면ID 조회
   */
   public selectScrnIdPopList(searchVo: ComScrnIdVo){
    return this.cmmGateway.post('com/popup/selectScrnId.do', searchVo);
  }

  /**
   * 전자납부 납부
   */
  public insertComElctRcve(searchVo: ComElctRcveVo){
    return this.cmmGateway.post('com/popup/insertComElctRcve.do', searchVo);
  }

  /**
   * 베치 스케줄 목록 조회
   */
  public selectBatchSchdulList(searchVo: ComBtchmgmtSchdVo){
    return this.cmmGateway.post('com/popup/selectBatchSchdulList.do', searchVo);
  }

  /**
   * 베치 스케줄 목록 조회
   */
  public selectBatchOpertList(searchVo: ComBtchmgmtVo){
    return this.cmmGateway.post('com/popup/selectBatchOpertList.do', searchVo);
  }

  /**
   * 기준정보 엑셀 업로드
   */
  public excelImportBaseInfo(comBaseInfoExcelVo: ComBaseInfoExcelVo){
    return this.cmmGateway.post('com/code/excelImportBaseInfo_ex.do', comBaseInfoExcelVo);
  }

  /**
   * 인증번호생성요청
   */
  public createCrtfNoRqst(comBaseInfoExcelVo: ComBaseInfoExcelVo){
    return this.cmmGateway.post('com/code/createCrtfNoRqst_ex.do', comBaseInfoExcelVo);
  }

  /**
   * 인증번호생성요청
   */
  public resetData(comBaseInfoExcelVo: ComBaseInfoExcelVo){
    return this.cmmGateway.post('com/code/resetData_ex.do', comBaseInfoExcelVo);
  }

  /**
   * 라벨목록 조회
   */
  public selectLblPopList(comLblVo: ComLblVo){
    return this.cmmGateway.post('com/popup/selectLblPopList.do', comLblVo);
  }

  /**
   * 문서코드 조회
   */
   public selectComDocCdList(searchVo: ComDocCdVo){
    searchVo.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/popup/selectDocCdList.do', searchVo);
  }

  /**
   * 문서컬럼 조회
   */
  public selectDocColList(searchVo: ComDocColVo){
    return this.cmmGateway.post('com/popup/selectDocColList.do', searchVo);
  }

}
