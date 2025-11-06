import { Injectable } from '@angular/core';
import { CmmDetailCodeVo, CmmLocaleService, CmmModalSelectComponent, ObjectUtil, StringUtil, ValidUtil } from 'cmm-lib';

import { ComPopupService } from '../services/com-popup.service';
import { CodeDetlPopupComponent } from '../popup/code-detl-popup/code-detl-popup.component';
import { ComOrgnPopupComponent } from '../popup/com-orgn-popup/com-orgn-popup.component';
import { ComOrgnInfoVo } from '../model/com-orgn-info-vo';
import { ComEmpPopupComponent } from '../popup/com-emp-popup/com-emp-popup.component';
import { ComEmpInfoVo } from '../model/com-emp-info-vo';
import { ComCoPopupComponent } from '../popup/com-co-popup/com-co-popup.component';
import { ComCoVo } from '../model/com-co-vo';
import { ComCoDclrCdTpPopupComponent } from '../popup/com-co-dclr-cd-tp-popup/com-co-dclr-cd-tp-popup.component';
import { ComCoDclrCdVo } from '../model/com-co-dclr-cd-vo';
import { ComCoUserPopupComponent } from '../popup/com-co-user-popup/com-co-user-popup.component';
import { ComCoUserVo } from '../model/com-co-user-vo';
import { ComCntyittPopupComponent } from '../popup/com-cntyitt-popup/com-cntyitt-popup.component';
import { ComCntyittVo } from '../model/com-cntyitt-vo';
import { ComIttPopupComponent } from '../popup/com-itt-popup/com-itt-popup.component';
import { ComIttVo } from '../model/com-itt-vo';
import { ComIttUserPopupComponent } from '../popup/com-itt-user-popup/com-itt-user-popup.component';
import { ComIttUserVo } from '../model/com-itt-user-vo';

/**
 * 동적컬럼 컴포넌트 설정 서비스
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class ComDynamicService {

  constructor(
    private localeService: CmmLocaleService,
    private comPopupService: ComPopupService
  ) { }

  public codeWidth = [
    {item: 'HALF', itemNm: 'HALF'},
    {item: 'HALFBLANK', itemNm: 'HALFBLANK'},
    {item: 'FULL', itemNm: 'FULL'}
  ];

  public codeInput = [
    {item: 'textinput', itemNm: 'textinput'},
    {item: 'numberinput', itemNm: 'numberinput'},
    {item: 'dateinput', itemNm: 'dateinput'},
    {item: 'selectbox', itemNm: 'selectbox'},
    {item: 'radiobox', itemNm: 'radiobox'},
    {item: 'checkbox', itemNm: 'checkbox'},
    {item: 'textarea', itemNm: 'textarea'},
    {item: 'popup', itemNm: 'popup'},
    {item: 'span', itemNm: 'span'},
    {item: 'detailtitle', itemNm: 'detailtitle'},
    {item: 'datetime', itemNm: 'datetime'},
    {item: 'timeinput', itemNm: 'timeinput'},
    {item: 'yearinput', itemNm: 'yearinput'},
    {item: 'quarteryear', itemNm: 'quarteryear'}
  ];

  /**
   * input 타입별 초기화
   */
  public initValue(item: any){
    if(item.input === 'numberinput'){
      return 0;
    }if(item.input === 'checkbox'){
      return [];
    }else{
      return '';
    }
  }

  /**
   * Validation Setting
   */
  public setValid(item: any): Array<any>{
    const valids = item.valid?.split(',').map((item: string)=>item.trim());
    const validArr: Array<any> = [];
    valids?.forEach((valid:string) => {
      if(valid === 'required'){
        item.required = true;
        validArr.push(ValidUtil.required);
      }else if(valid === 'cntrNo'){
        validArr.push(ValidUtil.cntrNo);
      }else if(valid === 'hsCd'){
        validArr.push(ValidUtil.hsCd);
      }else if(valid === 'nonSpecial'){
        validArr.push(ValidUtil.nonSpecial);
      }else if(valid === 'isDate'){
        validArr.push(ValidUtil.isDate);
      }else if(valid === 'is24Time'){
        validArr.push(ValidUtil.is24Time);
      }else if(valid === 'isDateTime'){
        validArr.push(ValidUtil.isDateTime);
      }else if(valid === 'isNumber'){
        validArr.push(ValidUtil.isNumber);
      }else if(valid === 'isAlphabet'){
        validArr.push(ValidUtil.isAlphabet);
      }else if(valid === 'isUpperNum'){
        item.upperType = true;
        validArr.push(ValidUtil.isUpperNum);
      }else if(valid === 'isUpperNum2'){ // 언더바허용
        item.upperType = true;
        validArr.push(ValidUtil.isUpperNum2);
      }else if(valid === 'isDecimal'){
        validArr.push(ValidUtil.isDecimal);
      }else if(valid.includes('max(')){
        validArr.push(ValidUtil.max( this.getNumberLimit(valid) ));
      }else if(valid.includes('min(')){
        validArr.push(ValidUtil.min( this.getNumberLimit(valid) ));
      }else if(valid.includes('greaterThan(')){
        validArr.push(ValidUtil.greaterThan( this.getNumberLimit(valid) ));
      }else if(valid.includes('lessThan(')){
        validArr.push(ValidUtil.lessThan( this.getNumberLimit(valid) ));
      }else if(valid.includes('patternNumber(')){
        validArr.push(ValidUtil.patternNumber( this.getStringLimit(valid).replaceAll('|', ',') ));
      }else if(valid.includes('maxLength(')){
        item.maxLength = this.getNumberLimit(valid);
        validArr.push(ValidUtil.maxLength( item.maxLength ));
      }else if(valid.includes('minLength(')){
        validArr.push(ValidUtil.minLength( this.getNumberLimit(valid) ));
      }else if(valid.includes('equalLength(')){
        validArr.push(ValidUtil.equalLength( this.getNumberLimit(valid) ));
      }else if(valid.includes('patternType(')){
        item.patternType = this.getStringLimit(valid);
        validArr.push(ValidUtil.patternType( item.patternType ));
      }else if(valid.includes('code(')){
        item.codeId = this.getStringLimit(valid);
      }else if(valid.includes('add(')){
        item.addItem = this.getStringLimit(valid);
      }else if(valid.includes('remove(')){
        item.removeItem = this.getStringLimit(valid).replaceAll('|', ',');
      }else if(valid.includes('labelType(')){
        item.labelType = this.getStringLimit(valid);
      }else if(valid.includes('popup(')){
        item.popup = this.getStringLimit(valid);
      }
    });
    if(item.input === 'numberinput'){
      return [0, validArr];
    }else if(item.input === 'checkbox'){
      return [[], validArr];
    }else{
      return ['', validArr];
    }
  }
  private getNumberLimit(valid: string): number {
    const limit = valid.substring(valid.indexOf('(')+1, valid.indexOf(')'));
    return Number(limit);
  }
  private getStringLimit(valid: string): string {
    const limit = valid.substring(valid.indexOf('(')+1, valid.indexOf(')'));
    return limit;
  }

  /**
   * popup 유형별 컴포넌트 설정
   */
  public getPopupType(type: string){
    let rtnPopup: any = {};
    if(type === 'ORGN_CD'){
      rtnPopup = {popup: ComOrgnPopupComponent, size: 'modal-lg', code: 'orgnCd', codeNm: 'orgnNm'};
    }else if(type === 'EMP_ID'){
      rtnPopup = {popup: ComEmpPopupComponent, size: 'modal-lg', code: 'pbsrNo', codeNm: 'empNm'};
    }else if(type === 'COMN_CD'){
      rtnPopup = {popup: CodeDetlPopupComponent, size: 'modal-md', code: 'cdVdval', codeNm: 'cdVdvalNm'};
    }else if(type === 'CO_CD'){
      rtnPopup = {popup: ComCoPopupComponent, size: 'modal-lg', code: 'tin', codeNm: 'coNm'};
    }else if(type === 'CO_DCLR'){
      rtnPopup = {popup: ComCoDclrCdTpPopupComponent, size: 'modal-lg', code: 'coDclrCd', codeNm: 'coNm'};
    }else if(type === 'CO_USER'){
      rtnPopup = {popup: ComCoUserPopupComponent, size: 'modal-lg', code: 'userId', codeNm: 'userNm'};
    }else if(type === 'CNTY_ITT'){
      rtnPopup = {popup: ComCntyittPopupComponent, size: 'modal-lg', code: 'cntyIttCd', codeNm: 'cntyIttNm'};
    }else if(type === 'ITT_CD'){
      rtnPopup = {popup: ComIttPopupComponent, size: 'modal-lg', code: 'ittCd', codeNm: 'ittNm'};
    }else if(type === 'ITT_USER'){
      rtnPopup = {popup: ComIttUserPopupComponent, size: 'modal-lg', code: 'userId', codeNm: 'userNm'};
    }
    return rtnPopup;
  }

  public event_changePopupValue(cmp: CmmModalSelectComponent, type: string){
    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }
    if(type === 'ORGN_CD' && cmp.value.length >= 3 && cmp.value.length <= 5) {
      const searchVo:ComOrgnInfoVo = new ComOrgnInfoVo();
      searchVo.orgnCd = cmp.value;
      this.comPopupService.selectComOrgnNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.orgnNm)){
          cmp.valueNm = res.orgnNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type === 'EMP_ID' && cmp.value.length >= 5) {
      const searchVo:ComEmpInfoVo = new ComEmpInfoVo();
      searchVo.pbsrNo = cmp.value;
      this.comPopupService.selectComEmpNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.empNm)){
          cmp.valueNm = res.empNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type.includes('COMN_CD')) {
      const typeArr = type.split('|');
      const searchVo:CmmDetailCodeVo = new CmmDetailCodeVo();
      searchVo.comnCd = typeArr.length > 1? typeArr[1]:'';
      searchVo.cdVdval = cmp.value;
      this.comPopupService.selectCdVdvalNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.cdVdvalNm)){
          cmp.valueNm = res.cdVdvalNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type.includes('CO_CD') && cmp.value.length >= 14) {
      const searchVo:ComCoVo = new ComCoVo();
      searchVo.tin = cmp.value;
      this.comPopupService.selectComCoNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.coNm)){
          cmp.valueNm = res.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type.includes('CO_DCLR') && cmp.value.length === 5) {
      const searchVo:ComCoDclrCdVo = new ComCoDclrCdVo();
      searchVo.coDclrCd = cmp.value;
      this.comPopupService.selectComCoDclrCdNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.coNm)){
          cmp.valueNm = res.coNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type.includes('CO_USER') && cmp.value.length >= 5) {
      const searchVo:ComCoUserVo = new ComCoUserVo();
      searchVo.userId = cmp.value;
      this.comPopupService.selectComCoUserNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.userNm)){
          cmp.valueNm = res.userNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type.includes('CNTY_ITT') && cmp.value.length >= 5) {
      const searchVo:ComCntyittVo = new ComCntyittVo();
      searchVo.cntyIttCd = cmp.value;
      this.comPopupService.selectCntyittNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.cntyIttNm)){
          cmp.valueNm = res.cntyIttNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type.includes('ITT_CD') && cmp.value.length >= 5) {
      const searchVo:ComIttVo = new ComIttVo();
      searchVo.ittCd = cmp.value;
      this.comPopupService.selectComIttNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.ittNm)){
          cmp.valueNm = res.ittNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else if(type.includes('ITT_USER') && cmp.value.length >= 5) {
      const searchVo:ComIttUserVo = new ComIttUserVo();
      searchVo.userId = cmp.value;
      this.comPopupService.selectComIttUserNm(searchVo).subscribe((res:any) => {
        if(ObjectUtil.hasValue(res.userNm)){
          cmp.valueNm = res.userNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    }else{
      cmp.valueNm = '';
    }
  }
}
