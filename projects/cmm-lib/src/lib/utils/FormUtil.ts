import { Injector, ViewContainerRef } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, AbstractControl, FormArray } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import * as wjcGrid from '@grapecity/wijmo.grid';
import findIndex from 'lodash/findIndex';
import { CmmLocaleService } from '../services/cmm-locale.service';
import { CmmModalMessageComponent } from '../components/cmm-modal-message/cmm-modal-message.component';
import { CmmDragMessageComponent } from '../components/cmm-drag-message/cmm-drag-message.component';
import { PaginationInfoVo } from '../model/PaginationInfoVo';
import { CmmShareService } from '../services/cmm-share.service';
import { ObjectUtil } from './ObjectUtil';
import { StringUtil } from './StringUtil';
import { CmmInjector } from '../cmm-lib.module';
import { ArrayUtil } from './ArrayUtil';
import { PipeUtil } from './PipeUtil';

declare var $: any;

export class FormUtil {

  public modalRef?: BsModalRef;

  constructor(
    private toastr?: ToastrService,
    private localeService?: CmmLocaleService,
    private modalService?: BsModalService
  ) { }

  /**
   *
   * @param formVo
   * @param voArr
   * @param validators
   */
  public getMultiFormGroup(formVo:any, voArr: Array<{field:string, validator?: any, formVo?: any}>, validators?:any): FormGroup {
    const formGroup: FormGroup = this.getFormGroup(formVo, validators);

    for(const field in formVo){
      if (formVo.hasOwnProperty(field)) {
        const fieldIdx = findIndex(voArr, {'field':field});
        if(fieldIdx>=0){

          const currValidator = voArr[fieldIdx].validator;
          if(Array.isArray(formVo[field])){
            formGroup.removeControl(field);

            const formArr: FormArray = new FormBuilder().array(formVo[field], currValidator);
            formGroup.setControl(field, formArr);

          }else{
            formGroup.removeControl(field);
            const currGroup: FormGroup = this.getFormGroup(formVo[field], currValidator);
            formGroup.addControl(field, currGroup);
          }

        }
      }
    }

    return formGroup;
  }

  private checkAndBindValidator(formControl:any, field: string, validator: any){
    if (!formControl[field]) return;

    if(Array.isArray(validator)){
      if(typeof validator[0] === 'string'){ // 첫번째 인자로 라벨ID를 넣을 수 있도록 함
        formControl[field].name = this.localeService?.translate(validator[0]);
        formControl[field].setValidators(validator.splice(1));
      }else{
        formControl[field].setValidators(validator);  
      }
    }else{
      formControl[field].setValidators(validator);
    }
  }

  /**
   * FormGroup setting with formVo
   */
  public getFormGroup(formVo:any, validators?:any): FormGroup {
    const formGroup: FormGroup = new FormBuilder().group(formVo);

    if(ObjectUtil.hasValue(validators)){
      for (const field in validators){
        if (validators.hasOwnProperty(field)) {
          this.checkAndBindValidator(formGroup.controls, field, validators[field]);
        }
      }
    }
    return formGroup;
  }

  /**
   * Get only FormControls from current formGroup.
   * @param formGroup
   */
  public getControls(formGroup: FormGroup): Array<AbstractControl>{
    const allControls = Object.keys(formGroup.controls).map(controlName => formGroup.controls[controlName]);
    const controls = allControls.filter(control =>{
      if(control instanceof FormControl){
        return true;
      }else{
        return false;
      }
    });

    return controls;
  }


  /**
   * Form Validation : Validation pass is true
   */
  public formValid(formGroup: FormGroup): boolean {
    const allControls = Object.keys(formGroup.controls).map(controlName => {
      const ctr = {};
      ctr['name'] = controlName;
      ctr['value'] = formGroup.controls[controlName];
      return ctr;
    });
    const controls = allControls.filter(control =>{
      if(control['value'] instanceof FormControl){
        return true;
      }else{
        return false;
      }
    });

    const len = controls.filter(ctr => {
      const control = ctr['value'];
      const field = ctr['name'];
      try{
        control.markAsTouched();
        control.updateValueAndValidity();
      }catch(e){
        console.error(e);
        console.log('field = ' + field);
        throw e;
      }
      return control.invalid;
    }).length;

    return !len;
  }

  public formArrValidMessage(formArr: any, vo: any, formGroupId?: string): string {
    const arr = <FormArray>formArr;
    let arrResult = '';
    let result = 'true';
    let groupId = formGroupId;
    for(let i = 0; i<arr.length; i++){
        const control: any = arr.at(i);
        if(formGroupId){
          groupId = formGroupId + i; // index를 formGroupId로 지정
        }
        const currResult = this.formValidMessage(control, vo[i], groupId);
        if(currResult!=='true'){
          result = 'false';
          arrResult += currResult + '<br/>';
        }
    }
    if(result!=='true'){
      result = arrResult;
    }
    return result;
  }

  /**
   * Form Validate and Messaging
   *
   * required, minlength, maxlength, pattern
   */
  public formValidMessage(formGroup: FormGroup, vo: any, formGroupId?: string): string {
    let validMessage = '<div class="valid">';
    let currField = '';
    try{

      // tslint:disable-next-line:forin
      for (const field in vo) { // formGroup의 값을 vo값으로 세팅
        currField = field;
        if (! vo.hasOwnProperty(currField)) {
          continue;
        }
        const fieldName: string = currField;
        if(fieldName === 'constructor'){
          continue;
        }
        if(formGroup.value[currField] !== vo[currField]){
          formGroup.patchValue({[fieldName] : vo[currField]});
        }
      }
      if (this.formValid(formGroup)) { // formGroup validate
        return 'true';
      }
      // tslint:disable-next-line:forin
      for (const field in vo) { // Error Message control
        currField = field;
        if (! vo.hasOwnProperty(currField)) {
          continue;
        }
        const control = formGroup.get(currField);
        if(!control) continue;
        // *=(contain), ^=(start with), $=(end with), ~=(word contain)

        let fieldLabel = $('label[for='+currField+']').first().text();
        if(formGroupId!==undefined){
          if(StringUtil.isBlank(fieldLabel)){
            fieldLabel = $('#'+formGroupId).find('label[for$='+currField+']').first().text();
          }
        }else{
          if(StringUtil.isBlank(fieldLabel)){
            fieldLabel = $('label[for$=_'+currField+']').first().text();
          }
        }
        if(StringUtil.isBlank(fieldLabel)){
          fieldLabel = $('label[for$=_'+currField+']').first().text();
        }
        if (StringUtil.isBlank(fieldLabel)) {
          fieldLabel = $('div.wj-header').find('[name$=_' + currField + ']').first().text();
        }
        if (StringUtil.isBlank(fieldLabel)) {
          if(control && control['name']){
            fieldLabel = control['name'];
          }
          if (StringUtil.isBlank(fieldLabel)) {
            fieldLabel = currField;
          }
        }
        fieldLabel = fieldLabel.replace('*', '');
        fieldLabel = fieldLabel.trim();
        const validControl = this.validControl(control);

        for(let i = 0; i<validControl.length; i++){
          if(StringUtil.isBlank(fieldLabel)){
            continue;
          }
          validMessage += '<div class="row"><div class="col-sm-3">' + fieldLabel;
          validMessage += '</div><div class="col-sm-2"> : ' + validControl[i].errTitle;
          validMessage += '</div><div class="col-sm-7"> : ' + validControl[i].errMsg + '</div></div>';
        }
      }
    }catch(e){
      console.error(e);
      console.log('currField='+currField);
      throw e;
    }
    validMessage += '</div>';
    return validMessage;
  }

  /**
   * Validation Tooltip
   */
  public validTooltip(control: AbstractControl){
    let errMsg = ''; // 반환 검증 메세지
    if(control.valid){
      return errMsg;
    }else if(control.hasError('required')){ // 필수오류인 경우
      // errMsg = this.localeService.messageformat('msg.00023'); // 해당 항목은 필수항목입니다.
      return errMsg; // 필수오류는 directive 및 tooltip으로 지원안함. 이미 라벨에 표시되고 있기 때문.
    }else{
      const validControl = this.validControl(control);
      for(let i = 0; i<validControl.length; i++){
        errMsg += validControl[i].errMsg + '\r\n';
      }
    }
    return errMsg;
  }

  /**
   * WijmoGrid Edit Validation
   */
  public cellEditValid(checkForm: FormGroup, event: wjcGrid.CellRangeEventArgs): boolean{
    const binding: any = event.panel.grid._getBindingColumn(event.panel, event.row, event.panel.columns[event.col]).binding;
    const control = checkForm.controls[binding];
    const newVal = event.panel.grid.getCellData(event.row, event.col, false);
    control.patchValue(newVal);
    const msg = this.validTooltip(control);
    if(StringUtil.isNotBlank(msg)){
      this.toastrMessage('warning', msg);
      return false; // 결함발생
    }else{
      return true; // 결함없음
    }
  }

  private getControlName(control: AbstractControl){
    let controlName = '';
    const parent = control['_parent'];

    // only such parent, which is FormGroup, has a dictionary
    // with control-names as a key and a form-control as a value
    if (parent instanceof FormGroup){
        // now we will iterate those keys (i.e. names of controls)
        Object.keys(parent.controls).forEach((name) =>{
            // and compare the passed control and
            // a child control of a parent - with provided name (we iterate them all)
            if (control === parent.controls[name]){
                // both are same: control passed to Validator
                //  and this child - are the same references
                controlName = name;
            }
        });
    }
    // we either found a name or simply return null
    return controlName;
  }

  /**
   * Form Control Validation
   */
  public validControl(control: AbstractControl): Array<any> {
    const rtnArray: Array<any> = [];
    let errTitle = '[Error]';
    let errMsg = ''; // 반환 검증 메세지
    let validValue = ''; // 메세지 파라미터
    if(control && control.invalid){
      for (const key in control.errors) {
        if (! control.errors.hasOwnProperty(key)) {
          continue;
        }

        if(key === 'min'){
          validValue = control.errors['min'].min; // 설정값 : min.min, 실제값 : min.actual
          errMsg = this.localeService?.messageformat('msg.00019', [validValue]); // 해당 항목은 최소값이 [{0}] 입니다.
          errTitle = this.localeService?.translate('L_VLDT_MIN'); //   '[Minimum Value]';
        }else if(key === 'byteMin'){
          validValue = control.errors['byteMin'].requiredByteMin;
          errMsg = this.localeService?.messageformat('msg.00019', [validValue]); // 해당 항목은 최소값이 [{0}] 입니다.
          errTitle = this.localeService?.translate('L_VLDT_BYTE_MIN'); //   '[Byte Minimum Value]';
        }else if(key === 'max'){
          validValue = control.errors['max'].max;
          errMsg = this.localeService?.messageformat('msg.00020', [validValue]); // 해당 항목은 최대값이 [{0}] 입니다.
          errTitle = this.localeService?.translate('L_VLDT_MAX'); //   '[Maximum Value]';
        }else if(key === 'byteMax'){
          validValue = control.errors['byteMax'].requiredByteMax;
          errMsg = this.localeService?.messageformat('msg.00020', [validValue]); // 해당 항목은 최소값이 [{0}] 입니다.
          errTitle = this.localeService?.translate('L_VLDT_BYTE_MAX'); //   '[Byte Maximum Value]';
        }else if(key === 'minlength'){
          validValue = control.errors['minlength'].requiredLength;
          errMsg = this.localeService?.messageformat('msg.00021', [validValue]); // 해당 항목은 최소길이가 [{0}] 입니다.
          errTitle = this.localeService?.translate('L_VLDT_MIN_LEN'); //   '[Minimum Length]';
        }else if(key === 'maxlength'){
          validValue = control.errors['maxlength'].requiredLength;
          errMsg = this.localeService?.messageformat('msg.00022', [validValue]); // 해당 항목은 최대길이가 [{0}] 입니다.
          errTitle = this.localeService?.translate('L_VLDT_MAX_LEN'); //   '[Maximum Length]';
        }else if(key === 'required'){
          errMsg = this.localeService?.messageformat('msg.00023'); // 해당 항목은 필수항목입니다.
          errTitle = this.localeService?.translate('L_VLDT_RQRD'); //   '[Required]';
        }else if(key === 'requiredTrue'){
          errMsg = this.localeService?.messageformat('msg.00024'); // 해당 항목은 true 이어야 합니다.
          errTitle = this.localeService?.translate('L_VLDT_TRUE'); //   '[Required True]';
        }else if(key === 'email'){
          errMsg = this.localeService?.messageformat('msg.00025'); // 이메일 형식이 맞지 않습니다.
          errTitle = this.localeService?.translate('L_VLDT_EML'); //   '[Email]';
        }else if(key === 'pattern'){
          errMsg = this.localeService?.messageformat('msg.00026'); // 해당 항목은 형식이 맞지 않습니다.
          errTitle = this.localeService?.translate('L_VLDT_PTRN'); //   '[Pattern]';
        }else if(key === 'telNumber'){
          errMsg = this.localeService?.messageformat('msg.00027'); // 전화번호 형식이 맞지 않습니다.
          errTitle = this.localeService?.translate('L_VLDT_TEL_NUM'); //   '[TelNumber]';
        }else if(key === 'phoneNumber'){
          errMsg = this.localeService?.messageformat('msg.00028'); // 휴대전화 형식이 맞지 않습니다.
          errTitle = this.localeService?.translate('L_VLDT_MOBL_NUM'); //   '[PhoneNumber]';
        } else if (key === 'bizNumber') {
          errMsg = this.localeService?.messageformat('msg.00029'); // 사업자번호 형식이 맞지 않습니다.
          errTitle = this.localeService?.translate('L_VLDT_BIZ_NUM'); //   '[BizNumber]';
        } else if (key === 'nognCallNumber') {
          errMsg = this.localeService?.messageformat('msg.03604'); // 사업자번호 형식이 맞지 않습니다.
          errTitle = this.localeService?.translate('L_VLDT_NONG_NUM'); //   '[BizNumber]';
        } else if(key === 'tinNo'){
          errMsg = this.localeService?.messageformat('msg.01270'); // 첫번째 자리는 알파벳 대문자로 시작하고 14자리 이상이어야 합니다.
          errTitle = this.localeService?.translate('L_TIN'); //   '[BizNumber]';
        }else if(key === 'isNumber'){
          errMsg = this.localeService?.messageformat('msg.00030'); // 숫자형식이 아닙니다.
          errTitle = this.localeService?.translate('L_VLDT_NUM'); //   '[Number]';
        } else if (key === 'isAlphabet') {
          errMsg = this.localeService?.messageformat('msg.00031'); // 알바벳형식이 아닙니다.
          errTitle = this.localeService?.translate('L_VLDT_ALPH'); //   '[Alphabet]';
        } else if (key === 'isKorean') {
          errMsg = this.localeService?.messageformat('msg.03597'); // 한글형식이 아닙니다.
          errTitle = this.localeService?.translate('L_VLDT_KOREAN'); //   '[Korean]';
        } else if(key === 'isUpperNum'){
          errMsg = this.localeService?.messageformat('msg.00771'); // 영문대문자와 숫자만 사용 가능합니다.
          errTitle = this.localeService?.translate('L_VLDT_PTRN'); //   '[Pattern]';
        }else if(key === 'isUpperNum2'){
          errMsg = this.localeService?.messageformat('msg.00771'); // 영문대문자와 숫자만 사용 가능합니다.
          errMsg += '[_]';
          errTitle = this.localeService?.translate('L_VLDT_PTRN'); //   '[Pattern]';
        }else if(key === 'isDate'){
          errMsg = this.localeService?.messageformat('msg.00032'); // 날짜형식이 아닙니다.
          errTitle = this.localeService?.translate('L_VLDT_DT'); //   '[Date Error]';
        }else if(key === 'isDateTime'){
          errMsg = this.localeService?.messageformat('msg.00144'); // 날짜, 시간 형식이 아닙니다.
          errTitle = this.localeService?.translate('L_VLDT_DTTM'); //   '[DateTime Error]';
        }else if(key === 'isTime'){
          errMsg = this.localeService?.messageformat('msg.00145'); // 시간 형식이 아닙니다.
          errTitle = this.localeService?.translate('L_VLDT_TM'); //   '[Time Error]';
        }else if(key === 'nonSpecial'){
          errMsg = this.localeService?.messageformat('msg.00045'); // 특수문자가 포함되어 있습니다.
          errTitle = this.localeService?.translate('L_VLDT_NSCWR'); //   '[NonSpecial]';
        }else if(key === 'equalLength'){
          validValue = control.errors['equalLength'].requiredLength;
          errMsg = this.localeService?.messageformat('msg.00046', [validValue]); // 해당 항목은 길이가 [{0}]이어야 합니다.
          errTitle = this.localeService?.translate('L_VLDT_EQAL_LEN'); //   '[Length Error]';
        }else if(key === 'equalString'){
          errMsg = this.localeService?.messageformat('msg.00047'); // 해당 항목의 값이 잘못되었습니다.
          errTitle = this.localeService?.translate('L_VLDT_EQAL_STRI'); //   '[String Error]';
        }else if(key === 'badChar'){
          errMsg = this.localeService?.messageformat('msg.00045'); // 특수문자가 포함되어 있습니다.
          errMsg += '[' + control.errors['badChar'].badChar + ']';
          errTitle = this.localeService?.translate('L_VLDT_NSCWR'); //   '[NonSpecial]';
        }else if(key === 'greaterThan'){
          errMsg = this.localeService?.messageformat('msg.00134', [control.value, control.errors['greaterThan'].greaterThanValue]); // {0}항목의 값은 {1}보다 커야 합니다.
          errTitle = this.localeService?.translate('L_VLDT_GT'); //   '[greaterThan Error]';
        }else if(key === 'lessThan'){
          errMsg = this.localeService?.messageformat('msg.00135', [control.value, control.errors['lessThan'].lessThanValue]); // {0}항목의 값은 {1}보다 작아야 합니다.
          errTitle = this.localeService?.translate('L_VLDT_LT'); //   '[lessThan Error]';
        }else if(key === 'patternNumber'){
          // 입력된 값({0})  은(는) 총 자릿수 {1},  소수점미만 자릿수 {2}으로 표현하여야 합니다.
          errMsg = this.localeService?.messageformat('msg.02022',  [control.value, control.errors['patternNumber'].preciseNumber, control.errors['patternNumber'].fixedNumber]);
          errTitle = this.localeService?.translate('L_VLDT_ERR'); //   '[Error]';
        }else{
          errMsg = this.localeService?.messageformat('msg.00048'); // 해당 항목에 오류가 발생하였습니다.
          errTitle = this.localeService?.translate('L_VLDT_ERR'); //   '[Error]';
        }
        rtnArray.push({'errMsg': errMsg, 'errTitle': errTitle});
      }
    }

    return rtnArray;
  }

  /**
   * get Object about required FormControl
   */
  public getFormRequired(formGroup: FormGroup) {
    const formRequired = {};
    for (const field in formGroup.controls){
      if (!formGroup.controls.hasOwnProperty(field)) {
        continue;
      }
      const control = formGroup.controls[field];
      if (typeof(control.validator) !== 'function'){
        continue;
      }
      if(control.validator(control) === null){
        continue;
      }else{
        const hasValidator: boolean = control.validator(control)!.hasOwnProperty('required');
        if(hasValidator){
          formRequired[field] = true;
        }
      }
    }
    return formRequired;
  }

  /**
   * change Form Validator
   */
  public changeValidator(formGroup: FormGroup, validators:any){
    formGroup.clearValidators();
    formGroup.markAsUntouched();
    if(ObjectUtil.hasValue(validators)){
      for (const field in validators){
        if (validators.hasOwnProperty(field)) {
          this.checkAndBindValidator(formGroup.controls, field, validators[field]);
        }
      }
    }
    formGroup.markAsTouched(); // valiate initialize
    formGroup.updateValueAndValidity();
  }

  /**
   * Modal Message at Regist, Update, Delete
   *
   * modalStatus : primary, info, warning, success, danger
   * modalMessage : message
   * modalTitle : title
   */
  public modalMessage(modalStatus: string, modalMessage: string, modalTitle?: string){
    let modalSize = 'modal-dialog';
    if(modalMessage?.startsWith('<div class="valid">')){ // Validation message인 경우 modal size 조정
      modalSize = 'modal-lg';
    }
    const initParam = {
      modalStatus : modalStatus,
      modalSize : modalSize,
      title : modalTitle,
      message : modalMessage
    };
    this.modalRef = this.modalService?.show(CmmModalMessageComponent, {class: modalSize, initialState: initParam});
  }

  /**
   * Draggable Message Popup
   *
   * modalStatus : primary, info, warning, success, danger
   * modalMessage : message
   * modalTitle : title
   */
  public dragMessage(modalStatus: string, modalMessage: string, modalTitle?: string){
    let modalSize = 'modal-dialog';
    if(modalMessage.startsWith('<div class="valid">')){ // Validation message인 경우 modal size 조정
      modalSize = 'modal-lg';
    }
    const initParam = {
      modalStatus : modalStatus,
      modalSize : modalSize,
      title : modalTitle,
      message : modalMessage
    };
    this.modalRef = this.modalService?.show(CmmDragMessageComponent, {class: modalSize, initialState: initParam});
  }

  /**
   * Confirm Message
   *
   * modalStatus : info
   * confirmResult : true / false
   */
  public confirmMessage(confirmFunc: any, modalMessage: string, modalTitle?: string){
    if(!CmmInjector){
      confirmFunc(true);
      return;
    }
    const initParam = {
      modalStatus : 'warning',
      title : modalTitle,
      message : modalMessage,
      confirmYn : true
    };
    this.modalRef = this.modalService?.show(CmmModalMessageComponent, {initialState: initParam});

    const subscription = this.modalService?.onHidden.subscribe((reason: string) => {
      if (this.checkClosePopup(this.modalRef)) {
        if (this.modalRef?.content.confirm) {
          confirmFunc(true);
        }else {
          confirmFunc(false);
        }
        subscription?.unsubscribe();
      }else {
        if (this.modalRef?.content.scrnId === 'CMM-MODAL-MESSAGE') {
          confirmFunc(false);
        }
        // backdrop-click, esc
        subscription?.unsubscribe();
      }
    });
  }

  public confirmMessageService(confirmFunc: any, modalMessage: string, modalTitle?: string) {
    if (!CmmInjector) {
      confirmFunc(true);
      return;
    }
    const initParam = {
      modalStatus: 'info',
      title: modalTitle,
      message: modalMessage,
      confirmYn: true
    };
    this.modalRef = this.modalService?.show(CmmModalMessageComponent, { initialState: initParam });

    const subscription = this.modalService?.onHidden.subscribe((reason: string) => {
      if (this.checkClosePopup(this.modalRef)) {
        if (this.modalRef?.content.confirm) {
          confirmFunc(true);
        } else {
          confirmFunc(false);
        }
        subscription?.unsubscribe();
      } else {
        if (this.modalRef?.content.scrnId === 'CMM-MODAL-MESSAGE') {
          confirmFunc(false);
        }
        // backdrop-click, esc
        subscription?.unsubscribe();
      }
    });
  }

  /**
   * Toastr Message
   *
   * toastrStatus : info, warning, success, error
   * toastrMessage : message
   * toastrTitle : title
   */
  public toastrMessage(toastrStatus: string, toastrMessage: string, toastrTitle?: string){
    toastrMessage = this.localeService?.messageformat(toastrMessage);
    toastrTitle = this.localeService?.translate(toastrTitle);

    if(toastrStatus === 'info'){
      this.toastr?.info(toastrMessage, toastrTitle);
    }else if(toastrStatus === 'success'){
      this.toastr?.success(toastrMessage, toastrTitle);
    }else if(toastrStatus === 'warning'){
      this.toastr?.warning(toastrMessage, toastrTitle);
    }else if(toastrStatus === 'error'){
      this.toastr?.error(toastrMessage, toastrTitle);
    }else{
      this.toastr?.info(toastrMessage, toastrTitle);
    }
  }

  /**
   * formVo setting with pagingInfo (before sending server)
   */
  public pagingToVo(searchVo:any, pagingInfo:PaginationInfoVo){
    searchVo.pageIndex = pagingInfo.currentPageNo - 1;
    searchVo.pageUnit = pagingInfo.recordCountPerPage;
    searchVo.pageSize = pagingInfo.pageSize;
    searchVo.firstIndex = searchVo.pageIndex*pagingInfo.recordCountPerPage;
    searchVo.lastIndex = pagingInfo.lastRecordIndex;
    searchVo.recordCountPerPage = pagingInfo.recordCountPerPage;
    searchVo.totCnt = pagingInfo.totalRecordCount;
    return searchVo;
  }

  /**
   * popup event시 subscribe 후처리
   */
  public unsubscribe(subscriptions: Subscription[] | Subscription) {
    if(subscriptions instanceof Array){
      subscriptions.forEach((subscription: Subscription) => {
        subscription.unsubscribe();
      });
      subscriptions = [];
    }else{
      subscriptions.unsubscribe();
    }
  }

  /**
   * popup hidden시 event가 해당 popup으로 부터 호출되었는지 체크
   */
  public checkClosePopup(popupRef:BsModalRef|undefined): boolean{
    if(popupRef?.content.closePopup === popupRef?.content.scrnId){
      return true;
    }else{
      return false;
    }
  }

  /**
   * history 아이콘 클릭시 등록, 수정 이력을 표시함
   * 해당 vo는 등록, 수정 항목을 가지고 있어야 함
   */
  public showHistory(historyVo:any) {
    const option = {
      closeButton: true,
      timeOut: 10000
    };
    const title = '[' + this.localeService?.translate('L_HIST') + ']';
    let message = '';

    if(StringUtil.isBlank(historyVo.frstRegstId)){
      message = this.localeService?.messageformat('msg.00049'); // 이력정보가 없습니다.
      this.toastr?.warning(message, title, option);
    }else{
      message = '<table><tr><td>' + this.localeService?.translate('L_REGST');
      message += '</td><td> : ' + historyVo.frstRegstId;
      message += '</td></tr><tr><td>' + this.localeService?.translate('L_RGSR_DT');
      message += '</td><td> : ' + PipeUtil.timestamp(historyVo.frstRgsrDttm);
      message += '</td></tr><tr><td>' + this.localeService?.translate('L_CHPR');
      message += '</td><td> : ' + historyVo.lastChprId;
      message += '</td></tr><tr><td>' + this.localeService?.translate('L_CHG_DT');
      message += '</td><td> : ' + PipeUtil.timestamp(historyVo.lastChgDttm);
      message += '</td></tr></table>';
      this.toastr?.info(message, title, option);
    }
  }

  /**
   * 동적컬럼 데이터 초기화
   */
  public initDynamicData(dynamicData: Array<any>){
    const rtnData = ArrayUtil.copy(dynamicData);
    return rtnData.map(item => {
      if(typeof item.value === 'number'){
        item.value = 0;
      }else if(item.value instanceof Array){
        item.value = [];
      }else{
        item.value = '';
      }
      return item;
    });
  }

  /**
   * 동적컬럼 데이터 세팅
   */
  public setDynamicData(dynamicData: Array<any>, propNm: string, value: any){
    let dynamicColumn = dynamicData.find(item => item.propNm === propNm);
    if(dynamicColumn){
      dynamicColumn.value = value;
    }else{
      dynamicColumn = {propNm: propNm, value: value};
      dynamicData.push(dynamicColumn);
    }
  }

  /**
   * check browser size
   */
  public changeWinSize(){
    const cmmShareService = <CmmShareService>CmmInjector.get(CmmShareService);
    cmmShareService.cmmWinSize.next({width: window.innerWidth, height: window.innerHeight});
  }
}
