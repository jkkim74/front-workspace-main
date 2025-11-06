import { Injectable, isDevMode } from '@angular/core';
import { Observable, lastValueFrom } from 'rxjs';
import { map, tap } from 'rxjs/operators';

import { ObjectUtil } from '../utils/ObjectUtil';
import { ArrayUtil } from '../utils/ArrayUtil';
import { LocalStorageUtil } from '../utils/LocalStorageUtil';
import { LocaleConstants } from '../utils/LocaleConstants';

import { CmmCodeVo } from '../model/cmm-code-vo';
import { CmmDetailCodeVo } from '../model/cmm-detail-code-vo';
import { CmmLocaleVo } from '../model/cmm-locale-vo';
import { ItemInf } from '../model/item-inf';
import { CmmOrgnCdVo } from '../model/cmm-orgn-cd-vo';
import { CmmParamVo } from '../model/cmm-param-vo';

import { CmmGatewayService } from '../services/cmm-gateway.service';
import { CmmSrnoGsnVo } from '../model/cmm-srno-gsn-vo';

/**
 * Service de code commun 
 * !==공통코드 서비스==!
 *
 * Hwang Yongha
 */
@Injectable({
  providedIn: 'root'
})
export class CmmCodeService {

  /** Liste de codes commune !==공통 코드 목록==! */
  public codeList: Map<string, any> = new Map<string, any>();
  // Liste des codes de pays !==처리상태코드==! */
  public prcsSttsCdList: Array<ItemInf> = new Array<ItemInf>();
  // 코드명: 공통코드 팝업 열람시 코드명을 타이틀로 위치시키는데 사용
  public codeNmList: Array<any> = [];
  // 파라메터
  public paramList: Array<CmmParamVo> = new Array<CmmParamVo>();
  // 채번기준
  public srnoGsnList: Array<CmmSrnoGsnVo> = new Array<CmmSrnoGsnVo>();

  constructor(public cmmGateway: CmmGatewayService) {
    // 당일 데이터인 경우 LocalStorage에서 우선 로딩하고, 아닌 경우 새로 구성
    if(!isDevMode() && LocalStorageUtil.checkStorage('comCode')){
      this.codeList = LocalStorageUtil.loadCodeMap('codeList');
      this.codeNmList = LocalStorageUtil.loadLocal('codeNmList');
      this.paramList = LocalStorageUtil.loadLocal('paramList');
      this.srnoGsnList = LocalStorageUtil.loadLocal('srnoGsnList');
    }else{
      this.setCodeNm();
    }
  }

  /**
   * 코드목록을 Map으로 변환
   */
  public getCodeMap(codeId:string){
    return this.codeList.get(codeId).reduce((map: Map<string, string>, code: ItemInf) => { 
      map.set(code.item, code.itemNm); 
      return map; 
    }, new Map);
  }

  /**
   * 코드목록조회: Sample코드용
   */
  public selectListCode(searchVO: CmmCodeVo){
    searchVO.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/code/selectListCode_ex.do', searchVO);
  }

  /**
   * 코드 등록: Sample코드용
   */
   public insertCode(searchVO: CmmCodeVo){
    return this.cmmGateway.post('com/code/insertCode_ex.do', searchVO);
  }

  /**
   * 코드 수정: Sample코드용
   */
  public updateCode(searchVO: CmmCodeVo){
    return this.cmmGateway.post('com/code/updateCode_ex.do', searchVO);
  }

  /**
   * 코드 삭제: Sample코드용
   */
  public deleteCode(searchVO: CmmCodeVo){
    return this.cmmGateway.post('com/code/deleteCode_ex.do', searchVO);
  }

  /**
   * 코드상세목록 조회: Sample코드용
   */
  public selectListDetailCode(searchVO: CmmDetailCodeVo){
    return this.cmmGateway.post('com/code/selectListDetailCode_ex.do', searchVO);
  }

  /**
   * Recherchez le nom de code.
   * !==코드명을 조회한다.==!
   */
  public selectListCodeNm(searchVo: CmmCodeVo){
    return this.cmmGateway.post('com/etc/selectListCodeNm_ex.do', searchVo);
  }

  /**
   * !==조직목록 조회==!
   */
  public selectOrgnList(searchVO: CmmOrgnCdVo){
    return this.cmmGateway.post('com/code/selectOrgnList_ex.do', searchVO);
  }

  /*********************
   *  업무공통 서비스   *
   *********************/

  /**
   * 공통 코드 리스트 조회
   */
  public selectCodeList(searchVO: CmmDetailCodeVo){
    searchVO.locale = LocaleConstants.locale;
    return this.cmmGateway.postNoSpin('com/code/selectBusiComList_ex.do', searchVO);
  }

  /**
   * 파라메터 리스트 조회
   */
   public selectParamList(){
    const searchVO = new CmmLocaleVo();
    searchVO.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/code/selectParamList_ex.do', searchVO);
  }

  /**
   * 채번기준 리스트 조회
   */
  public selectSrnoGsnList(){
    const searchVO = new CmmLocaleVo();
    searchVO.locale = LocaleConstants.locale;
    return this.cmmGateway.post('com/code/selectSrnoGsnList_ex.do', searchVO);
  }

  /**
   * 코드명 조회
   */
  public setCodeNm(){
    this.codeNmList = [];
    this.selectListCodeNm(new CmmCodeVo()).subscribe((res)=>{
      for(let i = 0; i<res.resultList.length; i++){
        const item = res.resultList[i];
        this.codeNmList.push({
          comnCd: item.comnCd,
          comnCdNm: item.comnCdNm
        });
      }
      LocalStorageUtil.saveLocal('codeNmList', this.codeNmList);
    });
  }
  public getCodeNm(codeId: string): string{
    const code = ArrayUtil.findBy(this.codeNmList, 'comnCd', codeId);
    if(ObjectUtil.hasValue(code)){
      return code.comnCdNm;
    }else{
      return '';
    }
  }

  // 미사용
  public setCodeList2(codeId: string): Map<String, any>|Observable<any>{
    const codeIdArray = this.fiterCodeList(codeId);
    if(ArrayUtil.isEmpty(codeIdArray)){ // 필요코드가 이미 구성된 경우 코드조회 하지 않음
      return this.codeList;
    }

    const searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();
    searchVo.comnCd = codeIdArray.join(',');
    return this.selectCodeList(searchVo);
  }

  /**
   * 일반 메소드에서 코드리스트 구성
   * ComponentLoading시 Resolve서비스 코드구성에 사용
   */
  public setCodeList3(codeIdArray: Array<any>){
    const searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();
    searchVo.comnCd = codeIdArray.join(',');

    return this.selectCodeList(searchVo);
  }

  /**
   * 바인딩 변수에 코드 세팅
   */
  public setCode(codeId: string){
    const codeIdArray = this.fiterCodeList(codeId);
    if(ArrayUtil.isEmpty(codeIdArray)){
      return new Observable((observer)=>{
        observer.next(this.codeList.get(codeId));
        observer.complete();
      });
    }else{
      return this.setCodeList3(codeIdArray).pipe(
        map(res=>{
          this.insertCodeMap(res.resultList);
          return this.codeList.get(codeId);
        })
      );
    }
  }

  public fiterCodeList(codeId: string){
    const codeIdList = codeId.split(',').map((item) => item.trim()); // 공백제거
    const codeIdArray: Array<any> = [];
    for(let i = 0; i<codeIdList.length; i++){ // 기 조회코드 제거
      if(ObjectUtil.hasNoValue(this.codeList.get(codeIdList[i]))) {
        codeIdArray.push(codeIdList[i]);
      }
    }
    return codeIdArray;
  }

  /**
   * 코드값 가져오기
   * label : CodeLabel, Label
   */
  public getCode(codeId: string, value: string, label?: string){
    const codeArray = this.codeList.get(codeId);
    if(ArrayUtil.isEmpty(codeArray)){
      return '';
    }
    const code: ItemInf|undefined = ArrayUtil.findBy(codeArray, 'item', value);
    if(!code){
      return '';
    }
    if(label === 'CodeLabel'){
      return code.item + ' | ' + code.itemNm;
    }else{
      return code.itemNm;
    }
  }

  /**
   * 화면 컴포넌트 이동 전 resolve가드를 통해 코드리스트 구성
   */
  public async setCodeList(codeId: string){
    const codeIdArray = this.fiterCodeList(codeId);
    if(ArrayUtil.isEmpty(codeIdArray)){ // 필요코드가 이미 구성된 경우 코드조회 하지 않음
      return this.codeList;
    }
    const searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();
    searchVo.comnCd = codeIdArray.join(',');

    return await lastValueFrom(this.selectCodeList(searchVo).pipe(
      tap(res => { // 코드조회
        return this.insertCodeMap(res.resultList);
      })
    ));
  }

  public insertCodeMap(resultList: Array<any>){
    let codes: Array<ItemInf> = [];
    let codeId = '';
    let code:any;
    for(let index = 0; index < resultList.length; index++){
      code = resultList[index];
      if(index === 0){
        codeId = code.comnCd;
      }else if(codeId !== code.comnCd){
        this.codeList.set(codeId, codes);
        codeId = code.comnCd;
        codes = [];
      }
      codes.push({item:code.cdVdval, itemNm: code.cdVdvalNm});
      if(index === resultList.length - 1){
        this.codeList.set(codeId, codes);
      }
    }
    LocalStorageUtil.saveCodeMap('codeList', this.codeList);
    return this.codeList;
  }

  /**
   * 화면 컴포넌트 이동 전 resolve가드를 통해 공통코드리스트 구성
   */
  async setComCodeList(codeId: string){
    const codeIdArray = this.fiterCodeList(codeId);
    if( ! ArrayUtil.isEmpty(codeIdArray)){ // 새로 조회할 코드가 있는 경우
      const searchVo: CmmDetailCodeVo = new CmmDetailCodeVo();
      searchVo.comnCd = codeIdArray.join(',');

      return await lastValueFrom(this.selectCodeList(searchVo).pipe(
        map(res => { // 코드조회
          return this.insertCodeMap(res.resultList);
        })
      ));
    }
    // return new Promise<Map<string, any>>((resolve, reject)=>{});
    return null;
  }


  /**
   * 파라미터 목록 세팅
   */
   async setParamList(){
    if(ArrayUtil.isEmpty(this.paramList)) {
      return await lastValueFrom(this.selectParamList().pipe(
        map(res => {
          LocalStorageUtil.saveLocal('paramList', res.resultList);
          this.paramList = res.resultList;
          if(this.getParam('P_DT_FRMT')){
            LocaleConstants.dateFormat = this.getParam('P_DT_FRMT').toUpperCase();
          }
          if(this.getParam('P_DMSC_LANG_CD')){
            LocaleConstants.defaultLocale = this.getParam('P_DMSC_LANG_CD');
          }
          // return this.paramList;
        })
      ));
    }
  }

  /**
   * 파라메터 가져오기
   * label : id, name
   */
  public getParam(paramId: string): string{
    const paramVo = this.paramList?.find(item => item.prmtId === paramId);
    return paramVo? paramVo.prmtValCn : '';
  }

  /**
   * 파라메터 초기화 후 재로딩
   */
  public resetParam(){
    this.paramList = [];
    this.setParamList();
  }

  /**
   * 채번 목록 세팅
   */
  async setSrnoGsnList(){
    if(ArrayUtil.isEmpty(this.srnoGsnList)) {
      return await lastValueFrom(this.selectSrnoGsnList().pipe(
        map(res => {
          LocalStorageUtil.saveLocal('srnoGsnList', res.resultList);
          return this.srnoGsnList = res.resultList;
        })
      ));
    }
  }

}
