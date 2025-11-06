import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CmmGatewayService, DateUtil, ObjectUtil } from 'cmm-lib';
import { SmpCodeVo } from '../model/smp-code-vo';

@Injectable({
  providedIn: 'root'
})
export class SmpDynamicService {

  constructor(public cmmGateway: CmmGatewayService) { }

  public selectDynamicLayout(searchTp: string){
    if(searchTp === 'BSC'){
      return new Observable((observer)=>{
        observer.next(
          {resultList: [
            {label: 'L_APRE_EMP', propNm: 'apreEmp',input: 'textinput', valid: 'required, minLength(5)', width: 'HALF'},
            {label: 'L_TTWG',     propNm: 'ttwg',   input: 'numberinput', valid: 'max(99999), maxLength(5)', width: 'HALF'},
            {label: 'L_PRCS_DT',  propNm: 'prcsDt', input: 'dateinput', valid: 'required, isDate', width: 'HALF'},
            {label: 'L_BSOP_TP',  propNm: 'bsopTp', input: 'selectbox', valid: 'required, code(COM_0022), add(select)', width: 'HALF'},
            {label: 'L_RQST_TP',  propNm: 'rqstTp', input: 'checkbox', valid: 'code(COM_0003), add(all)', width: 'FULL'},
            {label: 'L_EMP_BWRK_STTS', propNm: 'empBwrkStts', input: 'radiobox', valid: 'code(COM_0006), remove(B|C), labelType(CodeLabel)', width: 'FULL'},
            {label: 'L_WRHS_ADDR',propNm: 'wrhsAddr',input: 'textarea', valid: 'required, maxLength(50)', width: 'FULL'},
            {label: 'L_CNTY_CD',  propNm: 'cntyCd', input: 'popup', valid: 'required, popup(CNTY_CD)', width: 'HALF'},
            {label: 'L_CLAS',     propNm: 'clasCd', input: 'popup', valid: 'required, popup(COMN_CD|COM_0009)', width: 'HALF'}
          ],
          bizValidScript: `
// parentVo: 신고서 공통항목
// item: 신고서 개별항목

if(parentVo.comnCd === 'CAG_0001' && item.apreEmp === 'CUPIA'){
  return '승인직원이 잘못되었습니다.';
}`         }
        );
        observer.complete();
      });
    }else{
      return new Observable((observer)=>{
        observer.next(
          {resultList: [
            {label: 'L_DPTR_DTTM',propNm: 'dptrDttm',input: 'datetime', valid: 'required', width: 'HALF'},
            {label: 'L_DCTIME',   propNm: 'dctime',   input: 'timeinput', valid: '', width: 'HALF'},
            {label: 'L_CMPR_YY',  propNm: 'cmprYy', input: 'yearinput', valid: 'required', width: 'HALF'},
            {label: 'L_EV_QRT',   propNm: 'evQrt', input: 'quarteryear', valid: 'required', width: 'HALF'},
            {label: 'L_CURR_CD',  propNm: 'currCd', input: 'popup', valid: 'required, popup(CURR_CD)', width: 'HALF'},
            {label: 'L_REGN_CD',  propNm: 'regnCd', input: 'popup', valid: 'popup(REGN_CD)', width: 'HALF'},
            {label: 'L_ORGN_CD',  propNm: 'orgnCd', input: 'popup', valid: 'popup(ORGN_CD)', width: 'HALF'},
            {label: 'L_CHPN_EMP', propNm: 'chpnEmp', input: 'popup', valid: 'popup(EMP_ID)', width: 'HALF'},
            {label: 'L_PYMN_BNK', propNm: 'pymnBnk', input: 'popup', valid: 'popup(BANK|A)', width: 'HALF'},
            {label: 'L_BNK_BRNH_CD', propNm: 'brnhCd', input: 'popup', valid: 'popup(BANK_BRNH|pymnBnk)', width: 'HALF'},
            {label: 'L_CO_ACPT',  propNm: 'coCd', input: 'popup', valid: 'popup(CO_CD)', width: 'HALF'},
            {label: 'L_FLGH_ENTR',propNm: 'coDclr', input: 'popup', valid: 'popup(CO_DCLR|B)', width: 'HALF'},
            {label: 'T_CO_EMP',   propNm: 'coUser', input: 'popup', valid: 'popup(CO_USER)', width: 'HALF'},
            {label: 'L_CNTY_ITT_CD', propNm: 'cntyItt', input: 'popup', valid: 'popup(CNTY_ITT)', width: 'HALF'},
            {label: 'L_RCVE_ITT', propNm: 'rcveItt', input: 'popup', valid: 'popup(ITT_CD)', width: 'HALF'},
            {label: 'T_ITT_USER', propNm: 'ittUser', input: 'popup', valid: 'popup(ITT_USER)', width: 'HALF'},

            {label: 'L_WRHS',     propNm: 'wrhsCd', input: 'popup', valid: 'popup(WRHS), maxLength(5)', width: 'HALF'},
            {label: 'L_HS',       propNm: 'hsCd', input: 'popup', valid: 'popup(HSCD), patternType(hsCd)', width: 'HALF'},
            {label: 'L_MNUR',     propNm: 'vhclMnur', input: 'popup', valid: 'popup(VHCL_MNUR), maxLength(4)', width: 'HALF'},
            {label: 'L_VHCL_MDL', propNm: 'vhclMdl', input: 'popup', valid: 'popup(VHCL_MDL|vhclMnur), maxLength(9)', width: 'HALF'},

            {label: 'L_CAG_RQST_TP_CD', propNm: 'cagRqstTp',input: 'span', valid: 'code(CAG_0001)', width: 'HALFBLANK'},
            {label: 'L_DCLR_NO',  propNm: 'dclrNo', input: 'span', valid: 'patternType(clr002)', width: 'HALF'},
            {label: 'L_PRCS_DTTM',propNm: 'prcsDttm',input: 'span', valid: '', width: 'HALF'}
          ], 
          bizValidScript: ''}
        );
        observer.complete();
      });
    }
    
  }

  /**
   * 동적컬럼 샘플 데이터
   */
  public dynamicData = [
    {propNm: 'apreEmp', value: 'CUPIA'},
    {propNm: 'ttwg', value: 10000.56},
    {propNm: 'prcsDt', value: DateUtil.getToday()},
    {propNm: 'bsopTp', value: 'COM'},
    {propNm: 'rqstTp', value: ['01','02']},
    {propNm: 'empBwrkStts', value: 'A'},
    {propNm: 'wrhsAddr', value: '1600 Amphitheatre parkway mountain View, CA 94043'},
    {propNm: 'cntyCd', value: 'KR'},
    {propNm: 'clasCd', value: 'G08'},

    {propNm: 'dptrDttm', value: DateUtil.getDateTime()},
    {propNm: 'dctime', value: DateUtil.getTime()},
    {propNm: 'cmprYy', value: DateUtil.getYear(-1)},
    {propNm: 'evQrt', value: DateUtil.getQuarter()},
    {propNm: 'currCd', value: 'KRW'},
    {propNm: 'regnCd', value: 'KRADG'},
    {propNm: 'orgnCd', value: 'DGD'},
    {propNm: 'chpnEmp', value: 'CUPIA'},
    {propNm: 'cagRqstTp', value: 'ESM'},
    {propNm: 'pymnBnk', value: '10002'},
    {propNm: 'brnhCd', value: '100021'},
    {propNm: 'coCd', value: 'CUPIA00000001H'},
    {propNm: 'coDclr', value: 'B0001'},
    {propNm: 'coUser', value: 'SHIPPINGLINE'},
    {propNm: 'cntyItt', value: ''},
    {propNm: 'rcveItt', value: '10003'},
    {propNm: 'ittUser', value: 'COL001'},

    {propNm: 'wrhsCd', value: 'F0004'},
    {propNm: 'hsCd', value: '010121000000'},
    {propNm: 'vhclMnur', value: 'BA18'},
    {propNm: 'vhclMdl', value: 'BA18M0002'},

    {propNm: 'dclrNo', value: 'SDLT12018IMA000001I'},
    {propNm: 'prcsDttm', value: DateUtil.getDateTime()},
  ];

  /**
   * 동적컬럼 샘플 레이아웃 조회
   */
  public selectLayout(layoutId: string){
    if(layoutId === 'form018'){
      return new Observable((observer)=>{
        observer.next(
          {resultList: [
            {label: 'L_COMN_CD_ID',   propNm: 'comnCd',     input: 'textinput', width: 'HALF', valid: 'required, equalLength(8)'},
            {label: 'L_COMN_CD_NM',   propNm: 'comnCdNm',   input: 'textinput', width: 'HALF', valid: 'required, maxLength(30)'},
            {label: 'L_COMN_CD_DESC', propNm: 'cdDesc',     input: 'textinput', width: 'FULL', valid: 'maxLength(100)'},
            {label: 'L_BSOP_CLSF_CD', propNm: 'bsopClsfCd', input: 'selectbox', width: 'HALF', valid: 'required, code(COM_0022), add(select)'},
            {label: 'L_USE_YN',       propNm: 'useYn',      input: 'radiobox',  width: 'HALF', valid: 'required, code(COM_0016)'},
            
            {label: 'detail Title',   propNm: '',           input: 'detailtitle', width: 'FULL', valid: ''},
            {label: 'L_UPR_COMN_CD',  propNm: 'uprComnCd',  input: 'textinput', width: 'HALF', valid: 'equalLength(8)'},
            {label: 'L_XTRN_OFR_YN',  propNm: 'xtrnOfrYn',  input: 'radiobox',  width: 'HALF', valid: 'code(COM_0016)'}
          ], 
          bizValidScript: ''}
        );
        observer.complete();
      });
    }else{
      return null;
    }
  }

  /**
   * 실제로는 가변속성 데이터를 목록으로 서버에서 조회해야 함
   * 샘플에서는 가상으로 데이터를 구성한 것임
   */
  public selectDetlData(vo: SmpCodeVo): SmpCodeVo{
    const dynamicData: Array<any> = [];
    for(const field in vo){
      if (! vo.hasOwnProperty(field)) {
        continue;
      }
      dynamicData.push( {propNm: field, value: vo[field]} );
    }
    vo.dynamicData = dynamicData;
    return vo;
  }

  /**
   * Dynamic Grid Layout
   */
  public selectDynamicGridLayout(searchTp: string){
    if(searchTp === 'BSC'){
      return new Observable((observer)=>{
        observer.next(
          {resultList: [
            {label: 'L_APRE_EMP', propNm: 'apreEmp',input: 'textinput', valid: 'required, minLength(5)', width: 'HALF', gridWidth: '*'},
            {label: 'L_TTWG',     propNm: 'ttwg',   input: 'numberinput', valid: 'max(99999), maxLength(5)', width: 'HALF', gridWidth: '*'},
            {label: 'L_PRCS_DT',  propNm: 'prcsDt', input: 'dateinput', valid: 'required, isDate', width: 'HALF', gridWidth: '100'},
            {label: 'L_BSOP_TP',  propNm: 'bsopTp', input: 'selectbox', valid: 'required, code(COM_0022), add(select)', width: 'HALF', gridWidth: '*'},
            {label: 'L_RQST_TP',  propNm: 'rqstTp', input: 'checkbox', valid: 'code(COM_0003), add(all)', width: 'FULL', gridWidth: ''},
            {label: 'L_EMP_BWRK_STTS', propNm: 'empBwrkStts', input: 'radiobox', valid: 'code(COM_0006), remove(B|C), labelType(CodeLabel)', width: 'FULL', gridWidth: '*'},
            {label: 'L_WRHS_ADDR',propNm: 'wrhsAddr',input: 'textarea', valid: 'required, maxLength(50)', width: 'FULL', gridWidth: ''},
            {label: 'L_CNTY_CD',  propNm: 'cntyCd', input: 'popup', valid: 'required, popup(CNTY_CD)', width: 'HALF', gridWidth: ''},
            {label: 'L_CLAS',     propNm: 'clasCd', input: 'popup', valid: 'required, popup(COMN_CD|COM_0009)', width: 'HALF', gridWidth: ''}
          ]}
        );
        observer.complete();
      });
    }else{
      return new Observable((observer)=>{
        observer.next(
          {resultList: [
            {label: 'L_DPTR_DTTM',propNm: 'dptrDttm',input: 'datetime', valid: 'required', width: 'HALF', gridWidth: '120'},
            {label: 'L_DCTIME',   propNm: 'dctime',   input: 'timeinput', valid: '', width: 'HALF', gridWidth: '80'},
            {label: 'L_CMPR_YY',  propNm: 'cmprYy', input: 'yearinput', valid: 'required', width: 'HALF', gridWidth: '80'},
            {label: 'L_EV_QRT',   propNm: 'evQrt', input: 'quarteryear', valid: 'required', width: 'HALF', gridWidth: '80'},
            {label: 'L_CURR_CD',  propNm: 'currCd', input: 'popup', valid: 'required, popup(CURR_CD)', width: 'HALF', gridWidth: ''},
            {label: 'L_REGN_CD',  propNm: 'regnCd', input: 'popup', valid: 'popup(REGN_CD)', width: 'HALF', gridWidth: ''},
            {label: 'L_ORGN_CD',  propNm: 'orgnCd', input: 'popup', valid: 'popup(ORGN_CD)', width: 'HALF', gridWidth: ''},
            {label: 'L_CHPN_EMP', propNm: 'chpnEmp', input: 'popup', valid: 'popup(EMP_ID)', width: 'HALF', gridWidth: ''},
            {label: 'L_PYMN_BNK', propNm: 'pymnBnk', input: 'popup', valid: 'popup(BANK|A)', width: 'HALF', gridWidth: ''},
            {label: 'L_BNK_BRNH_CD', propNm: 'brnhCd', input: 'popup', valid: 'popup(BANK_BRNH|pymnBnk)', width: 'HALF', gridWidth: ''},
            {label: 'L_CO_ACPT',  propNm: 'coCd', input: 'popup', valid: 'popup(CO_CD)', width: 'HALF', gridWidth: ''},
            {label: 'L_FLGH_ENTR',propNm: 'coDclr', input: 'popup', valid: 'popup(CO_DCLR|B)', width: 'HALF', gridWidth: ''},
            {label: 'T_CO_EMP',   propNm: 'coUser', input: 'popup', valid: 'popup(CO_USER)', width: 'HALF', gridWidth: ''},
            {label: 'L_CNTY_ITT_CD', propNm: 'cntyItt', input: 'popup', valid: 'popup(CNTY_ITT)', width: 'HALF', gridWidth: ''},
            {label: 'L_RCVE_ITT', propNm: 'rcveItt', input: 'popup', valid: 'popup(ITT_CD)', width: 'HALF', gridWidth: ''},
            {label: 'T_ITT_USER', propNm: 'ittUser', input: 'popup', valid: 'popup(ITT_USER)', width: 'HALF', gridWidth: ''},
            {label: 'L_WRHS',     propNm: 'wrhsCd', input: 'popup', valid: 'popup(WRHS), maxLength(5)', width: 'HALF', gridWidth: ''},
            {label: 'L_HS',       propNm: 'hsCd', input: 'popup', valid: 'popup(HSCD), patternType(hsCd)', width: 'HALF', gridWidth: ''},
            {label: 'L_MNUR',     propNm: 'vhclMnur', input: 'popup', valid: 'popup(VHCL_MNUR), maxLength(4)', width: 'HALF', gridWidth: ''},
            {label: 'L_VHCL_MDL', propNm: 'vhclMdl', input: 'popup', valid: 'popup(VHCL_MDL|vhclMnur), maxLength(9)', width: 'HALF', gridWidth: ''},

            {label: 'L_CAG_RQST_TP_CD', propNm: 'cagRqstTp',input: 'span', valid: 'code(CAG_0001)', width: 'HALFBLANK', gridWidth: '*'},
            {label: 'L_DCLR_NO',  propNm: 'dclrNo', input: 'span', valid: 'patternType(clr002)', width: 'HALF', gridWidth: '*'},
            {label: 'L_PRCS_DTTM',propNm: 'prcsDttm',input: 'span', valid: '', width: 'HALF', gridWidth: '*'}
          ]}
        );
        observer.complete();
      });
    }
  }

  /**
   * Dynamic Column Grid용 목록데이터 조회
   */
  public dynamicDataList(){
    const rtnList: Array<any> = [];
    ObjectUtil.copy(this.dynamicData).forEach((item: any, idx: number) => {
      // if(idx > 9) return;
      item['rnum'] = 1;
      if(item.propNm === 'apreEmp') item.value += '-1';
      if(item.propNm === 'prcsDt') item.value = DateUtil.getToday();
      rtnList.push(item);
    });
    ObjectUtil.copy(this.dynamicData).forEach((item: any, idx: number) => {
      // if(idx > 9) return;
      item['rnum'] = 2;
      if(item.propNm === 'apreEmp') item.value += '-2';
      if(item.propNm === 'prcsDt') item.value = DateUtil.getToday(2);
      rtnList.push(item);
    });
    ObjectUtil.copy(this.dynamicData).forEach((item: any, idx: number) => {
      // if(idx > 9) return;
      item['rnum'] = 3;
      if(item.propNm === 'apreEmp') item.value += '-3';
      if(item.propNm === 'prcsDt') item.value = DateUtil.getToday(4);
      rtnList.push(item);
    });
    return rtnList;
  }

}
