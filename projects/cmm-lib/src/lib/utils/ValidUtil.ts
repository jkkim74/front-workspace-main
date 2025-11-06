import { AbstractControl, Validators, ValidatorFn, ValidationErrors } from '@angular/forms';
import { StringUtil } from './StringUtil';
import { GlobalsConstants } from './GlobalsConstants';
import { LocaleConstants } from './LocaleConstants';
import { LocalStorageUtil } from './LocalStorageUtil';

declare let moment: any;

export class ValidUtil extends Validators {

  // min : number Type minimun value
  // max : number Type maximun value
  // minLength : string Type minimum length
  // maxLength : string Type maximum length
  // required : non-empty value
  // requiredTrue : value must true
  // email : email Type check
  // pattern : pattern check

  public static override required(control: AbstractControl): ValidationErrors | null{
    const controlValue = control.value;
    const currType = typeof control.value;

    if(currType==='string'){
      const trimmedValue = controlValue.trim();
      if(trimmedValue.length === 0){
        return {'required': true};
      }
    }
    return super.required(control);
  }

  public static override minLength(minLength: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const currType = typeof control.value;
      let controlValue = '';
      if(ValidUtil.isEmptyInputValue(control.value)){
        return null;
      }
      if(currType==='number'){
        controlValue = control.value+'';
      }else if(currType==='string'){
        controlValue = control.value;
      }else{
        throw new Error(`Unsupported value`);
      }
      const length: number = control.value ? control.value.length : 0;
      return length < minLength ?
          {'minlength': {'requiredLength': minLength, 'actualLength': length}} :
          null;
    };
  }

  public static override maxLength(maxLength: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const currType = typeof control.value;
      let controlValue = '';
      if(ValidUtil.isEmptyInputValue(control.value)){
        return null;
      }
      if(currType==='number'){
        controlValue = control.value+'';
      }else if(currType==='string'){
        controlValue = control.value;
      }else{
        throw new Error(`Unsupported value`);
      }

      const length: number = controlValue ? controlValue.length : 0;
      return length > maxLength ?
          {'maxlength': {'requiredLength': maxLength, 'actualLength': length}} :
          null;
    };
  }

  /** numberPattern : [example] : "16,3" - total size : 16 digit (include point size 3 digit), point size : 3 digit */
  public static patternNumber(numberPattern: String): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const currType = typeof control.value;
      let controlValue = '';
      const baseDigitPattern = numberPattern.split(',');
      let precisionNum = 0;
      let fixedNum = 0;
      if(baseDigitPattern.length===1){
        precisionNum = Number.parseInt(baseDigitPattern[0]);
        fixedNum = 0;
      }else if(baseDigitPattern.length===2){
        precisionNum = Number.parseInt(baseDigitPattern[0]);
        fixedNum = Number.parseInt(baseDigitPattern[1]);
      }

      if(ValidUtil.isEmptyInputValue(control.value)){
          return null;
      }
      if(currType==='number'){
        controlValue = control.value+'';
      }else if(currType==='string'){
        controlValue = control.value;
      }else{
        throw new Error(`Unsupported value`);
      }

      const errObj = {'patternNumber':{
        'preciseNumber':precisionNum,
        'fixedNumber':fixedNum
      }};

      let tempControlValue = '';
      let splitArr;
      if(controlValue.indexOf('1e-')===0){
        tempControlValue = parseFloat(controlValue).toFixed((Number)(controlValue.split('1e-')[1]));
        splitArr = tempControlValue.split('.');
      }else{
        splitArr = controlValue.split('.');
      }
      const positiveNum = splitArr[0]; // 자연수 영역
      const decimalNum = splitArr[1]; // 소수점 이하의 영역

      if(controlValue.indexOf('.')===-1 && controlValue.indexOf('1e-')===-1){ // 자연수
        if(precisionNum > fixedNum){  // 1 이상의 값만 허용인 경우
          const maxPositiveNumCnt = precisionNum - fixedNum;
          if(positiveNum.length>maxPositiveNumCnt){
            return errObj;
          }
        }else{  // 소수점으로의 표현인 경우
          return errObj;
        }
      }else{  // 소수점
        if(precisionNum > fixedNum){  // 1 이상의 값만 허용인 경우
          const maxPositiveNumCnt = precisionNum - fixedNum;
          if(positiveNum.length>maxPositiveNumCnt){
            return errObj;
          }else{
            if(decimalNum.length>fixedNum){
              return errObj;
            }
          }
        }else{  // 1 미만 소수점만 허용인 경우
          if( Number.parseInt(positiveNum) >0){
            return errObj;
          }
          const patternStr = '[1-9]';
          const p = new RegExp(patternStr, 'g');
          if(decimalNum.length > fixedNum){
            return errObj;
          }
          if((fixedNum-precisionNum) > decimalNum.indexOf(decimalNum.match(p)![0])){
            return errObj;
          }
        }
      }

      return null;

    };
  }

  public static isEmptyInputValue(value: any): boolean {
    return value === undefined || value == null || value.length === 0;
  }

  public static byteMin(requiredByteMin: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const currType = typeof control.value;
      if(StringUtil.isBlank(control.value)){
        return null;
      }
      let controlValue = '';
      if(currType==='string'){
        controlValue = control.value;
      }else{
        throw new Error(`Unsupported value`);
      }
      const len = this.getByteLength(controlValue);
      return len >= requiredByteMin ? null : {'byteMin': {'requiredByteMin':`${requiredByteMin}`, 'actualLength':len}};
    };
  }

  public static byteMax(requiredByteMax: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const currType = typeof control.value;
      if(StringUtil.isBlank(control.value)){
        return null;
      }
      let controlValue = '';
      if(currType==='string'){
        controlValue = control.value;
      }else{
        throw new Error(`Unsupported value`);
      }
      const len = this.getByteLength(controlValue);
      return len <= requiredByteMax ? null : {'byteMax': {'requiredByteMax':`${requiredByteMax}`, 'actualLength':len}};
    };
  }

  public static getByteLength(chkString: string){
    let resultLength = 0;
    for(let i = 0; i<chkString.length; i++){
      const c = chkString.charCodeAt(i);
      // tslint:disable-next-line:no-bitwise
      resultLength+=c>>11?3:c>>7?2:1;
    }
    return resultLength;
  }

  public static greaterThan(num: number){
    return (control: AbstractControl): ValidationErrors | null => {
      const currType = typeof control.value;
      let controlValue: number|null = null;
      if(ValidUtil.isEmptyInputValue(control.value)){
        return null;
      }
      if(currType==='number'){
        controlValue = control.value as number;
      }else{
        throw new Error(`Unsupported value`);
      }
      return controlValue > num ? null: {'greaterThan': {'greaterThanValue': num, 'actualValue': controlValue}};
    };
  }

  public static lessThan(num: number){
    return (control: AbstractControl): ValidationErrors | null => {
      const currType = typeof control.value;
      let controlValue: number|null = null;
      if(ValidUtil.isEmptyInputValue(control.value)){
        return null;
      }
      if(currType==='number'){
        controlValue = control.value as number;
      }else{
        throw new Error(`Unsupported value`);
      }
      return controlValue < num ? null: {'lessThan': {'lessThanValue': num, 'actualValue': controlValue}};
    };
  }

  /**
   * 일반 전화번호 형식
   */
  public static telNumber(control: AbstractControl) {
    // const pattern = /^[0-9]{2,3}-[0-9]{3,4}-[0-9]{4}$/;
    const pattern = /^\d{2,3}-\d{3,4}-\d{4}$/;
    // 국제전화 : ^\+[0-9](?:[- ]?[0-9]){,14}$
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'telNumber': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 휴대전화번호 형식
   */
  public static phoneNumber(control: AbstractControl) {
    // const pattern = /^01(?:0|1[6-9])-(?:\\d{3}|\\d{4})-\\d{4}$/;
    // const pattern = /^01(?:0|1[6-9])-[0-9]{3,4}-[0-9]{4}$/;
    const pattern = /^01\d{1}-\d{3,4}-\d{4}$/;
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'phoneNumber': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 사업자번호 형식
   */
  public static bizNumber(control: AbstractControl) {
    const pattern = /([0-9]{3})-([0-9]{2})-([0-9]{5})/g;
    // const pattern = /([0-9]{3})([0-9]{2})([0-9]{5})/g;
    // const pattern = /^[0-9]*$/;
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'bizNumber': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  public static nognCallNumber(control: AbstractControl) {
    const pattern = /^\d{8}$/;
    // const pattern = /([0-9]{3})([0-9]{2})([0-9]{5})/g;
    // const pattern = /^[0-9]*$/;
    if (StringUtil.isBlank(control.value)) {
      return null;
    } else if (pattern.test(control.value)) {
      return null;
    } else {
      return {
        'nognCallNumber': {
          'actual': control.value,
          'messageId': ''
        }
      };
    }
  }

  /**
   * TIN번호 형식
   */
  public static tinNo(control: AbstractControl) {
    // 첫번째 자리는 알파벳 대문자로 시작하고 14자리 이상이어야 합니다.
    return null;
    // const pattern = /^[A-Z]{1}[a-zA-Z0-9]*$/;
    // if(StringUtil.isBlank(control.value)){
    //   return null;
    // }else if(pattern.test(control.value) && control.value.length > 13){
    //   return null;
    // }else{
    //   return {'tinNo': {
    //     'actual': control.value,
    //     'messageId': ''
    //   }};
    // }
  }

  /**
   * 컨테이너번호 형식
   */
  public static cntrNo(control: AbstractControl) {
    // 소유자코드(영문4) + 일련번호(숫자6) + 체크번호(숫자1)
    const pattern = /([A-Z]{4})([0-9]{6})([0-9]{1})/g;
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value) && StringUtil.checkLength(control.value, 11)){
      return null;
    }else{
      return {'pattern': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * HSCode
   */
  public static hsCd(control: AbstractControl) {
    // 2자리, 4자리, 6자리, 8자리, 12자리 숫자로만 존재
    const pattern = /^[0-9]*$/;
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value) && (
      control.value.length === 2 || control.value.length === 4 || control.value.length === 6 || control.value.length === 8 || control.value.length === 12
    )){
      return null;
    }else{
      return {'pattern': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 소수점 숫자로만 구성
   */
  public static isDecimal(control: AbstractControl) {
    let pattern: RegExp;
    let patternStr = '';
    patternStr = '^[0-9]*.[0-9]*$';

    pattern = new RegExp(patternStr, 'g');
    if(ValidUtil.isEmptyInputValue(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'isDecimal': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 숫자로만 구성
   */
  public static isNumber(control: AbstractControl) {
    const pattern = /^[0-9]*$/;
    if(ValidUtil.isEmptyInputValue(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'isNumber': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
 * 숫자로만 구성
 */
  public static isNaturalNumber(control: AbstractControl) {
    const pattern = /^[0-9]*$/;
    if (ValidUtil.isEmptyInputValue(control.value)) {
      return null;
    } else if (pattern.test(control.value)) {
      return null;
    } else if (control.value <= 0) {
      return null;
    } else {
      return {
        'isNumber': {
          'actual': control.value,
          'messageId': ''
        }
      };
    }
  }

  /**
   * 영문으로만 구성
   */
  public static isAlphabet(control: AbstractControl) {
    const pattern = /^[A-Za-z]*$/;
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'isAlphabet': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 한글로만 구성
   */
  public static isKorean(control: AbstractControl) {
    const pattern = /^[가-힣]*$/;
    if (StringUtil.isBlank(control.value)) {
      return null;
    } else if (pattern.test(control.value)) {
      return null;
    } else {
      return {
        'isKorean': {
          'actual': control.value,
          'messageId': ''
        }
      };
    }
  }

  /**
   * 대문자영문과 숫자로만 구성
   */
  public static isUpperNum(control: AbstractControl) {
    const pattern = /^[A-Z0-9]*$/;
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'isUpperNum': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 대문자영문과 숫자로만 구성(언더바 허용)
   */
  public static isUpperNum2(control: AbstractControl) {
    const pattern = /^[A-Z0-9_]*$/;
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(pattern.test(control.value)){
      return null;
    }else{
      return {'isUpperNum2': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  public static isTime(control: AbstractControl) {
    const controlValue = control.value;
    const pattern = /^(([01]?[0-9]|1[0-2]):[0-5][0-9])|(([01]?[0-9]|1[0-2]):[0-5][0-9] [AP]?[M])$/gi;
    const isValid = pattern.test(controlValue);
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(isValid){
      return null;
    }else{
      return {'isTime': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 시간 형식 체크
   */
  public static is24Time(control: AbstractControl) {
    const controlValue = control.value;
    const pattern = /^(([01]?[0-9]|1[0-2]):[0-5][0-9])|(([01]?[0-9]|1[0-2]):[0-5][0-9]:[0-5][0-9])$/gi;
    const isValid = pattern.test(controlValue);
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(isValid){
      return null;
    }else{
      return {'isTime': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 날짜 시간 형식 체크
   */
  public static isDateTime(control: AbstractControl) {
    const dateFormat = LocaleConstants.dateFormat;
    if(ValidUtil.isEmptyInputValue(control.value)){
      return null;
    }
    const controlValue = control.value;
    const splittedValue = controlValue.split(' ');
    let date = null;
    let time: string = '';
    if(splittedValue.length !== 2){
      return null;
    }else{
      date = splittedValue[0];
      time = splittedValue[1];
    }
    const isDateValid = moment(date, dateFormat, true).isValid();
    const pattern = /^([01]?[0-9]|2[0-3]):[0-5][0-9]:[0-5][0-9]$/gi;
    const pattern2 = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/gi;
    const isTimeValid = pattern.test(time) || pattern2.test(time);
    if(StringUtil.isBlank(controlValue)){
      return null;
    }else if(isDateValid && isTimeValid){
      return null;
    }else{
      return {'isDateTime': {
        'actual' : controlValue,
        'messageId' : ''
      }};
    }
  }

  /**
   * 날짜형식 체크
   */
  public static isDate(control: AbstractControl) {
    const dateFormat = LocaleConstants.dateFormat;
    if(ValidUtil.isEmptyInputValue(control.value)){
      return null;
    }
    const isValid = moment(control.value, dateFormat, true).isValid();
    if(StringUtil.isBlank(control.value)){
      return null;
    }else if(isValid){
      return null;
    }else{
      return {'isDate': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 특수문자가 있으면 오류
   */
  public static nonSpecial(control: AbstractControl) {
    let rtnValue = true;
    const pattern = /[\{\}\[\]\/?.,;:|\)*~`!^\-_+<>@\#$%&\\\=\(\'\"]/gi;
    const strValue = control.value;
    if(StringUtil.isBlank(control.value)){
      return null;
    }
    for (let i = 0; i < strValue.length; i++) {	// 특수문자
      if (pattern.test(strValue.charAt(i))) {
        rtnValue = false;
        break;
      }
    }

    if(rtnValue){
      return null;
    }else{
      return {'nonSpecial': {
        'actual' : control.value,
        'messageId' : ''
      }};
    }
  }

  /**
   * 고정길이 체크
   */
  public static equalLength(equalLength: number) {
    return (control: AbstractControl): ValidationErrors | null => {
      const length: number = control.value ? control.value.length : 0;
      if(StringUtil.isBlank(control.value)){
        return null;
      }else if(length === equalLength){
        return null;
      }else{
        return {'equalLength': {
          'requiredLength': equalLength,
          'actual' : control.value,
          'messageId' : ''
        }};
      }
    };
  }

  /**
   * 특정 String 체크
   */
  public static equalString(equalString: string) {
    return (control: AbstractControl): ValidationErrors | null => {
      const length: number = control.value ? control.value.length : 0;
      if(StringUtil.splitEqual(equalString, control.value)){
        return null;
      }else{
        return {'equalString': {
          'required': equalString,
          'actual' : control.value,
          'messageId' : ''
        }};
      }
    };
  }

  /**
   * 금지문자 체크
   */
  public static badChar(badArr: Array<string>) {
    return (control: AbstractControl): ValidationErrors | null => {
      if(!StringUtil.checkHasString(control.value, badArr)){
        return null;
      }else{
        return {'badChar': {
          'actual': control.value,
          'badChar': badArr.join(','),
          'messageId': ''
        }};
      }
    };
  }

  /**
   * Pattern Type Check
   */
  public static patternType(ptn: string){
    return (control: AbstractControl): ValidationErrors | null => {
      if(ptn === 'cagMgmtNo' || ptn === 'cagMgmtNo22'){
        ptn = 'cagMgmtNo';
      }
      if(ptn === 'cagMgmtNo' && StringUtil.isNotBlank(control.value) && control.value.length >= 20){ // 20자리 이상인 경우
        ptn = 'cagMgmtNo22';
      }
      const controlValue = control.value;
      const ptnObj = this.getPattern(ptn, controlValue);
      const pattern = ptnObj.pattern;
      const ptnLen = ptnObj.ptnLen;
      if(!pattern){
        return null;
      }else if(StringUtil.isBlank(control.value)){
        return null;
      // }else if(pattern.test(control.value) && StringUtil.checkLength(control.value, ptnLen)){
      }else if(pattern!.test(control.value)){  // 세관/조직코드 가변길이 허용에 따른 길이체크 부분 주석 처리함.
        return null;
      }else{
        return {'pattern': {
          'actual' : control.value,
          'messageId' : ''
        }};
      }
    };
  }

  /**
   * 패스워드 체크
   */
  public static checkPassword(id: string, password: string) {
    // 길이체크
    if (!/^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d!@#$%^&*()]{8,15}$/.test(password)){
      return 'error.password.001'; // 숫자와 영문자 조합으로 8~15자리를 사용해야 합니다.
    }
    // if (!/^[a-zA-Z0-9]{8,15}$/.test(password)) {
    //   return 'error.password.001'; // 숫자와 영문자 조합으로 8~15자리를 사용해야 합니다.
    // }

    // 영숫자 조합체크
    const checkNumber = password.search(/[0-9]/g);
    const checkEnglish = password.search(/[a-z]/ig);
    if(checkNumber <0 || checkEnglish <0){
      return 'error.password.002'; // 숫자와 영문자를 혼용하여야 합니다.
    }

    // 반복문자 체크
    if(/(\w)\1\1\1/.test(password)){
      return 'error.password.003'; // 같은 문자를 4번 이상 사용하실 수 없습니다.
    }

    // ID포함 체크
    if(password.search(id) > -1){
      return 'error.password.004'; // 비밀번호에 아이디가 포함되었습니다.
    }

    return ''; // 이상없음
  }

  /**
   * 문자열 길이 체크
   */
  public static checkLength(value:string, len:number): boolean{
    if(value.length === len){
      return true;
    }else{
      return false;
    }
  }

  // 해외거래처부호 별도 요청
  private static getPattern(ptn: string, controlValue?: string){
    // 문서구별코드 : 3자리 모두 영수 가능
    const docTp = '([A-Z0-9]{3})';
    // 4자리 문서구별코드 : 4자리 모두 영수 가능
    const docTp4 = '([A-Z0-9]{4})';
    // 섹터코드 : 5자리 모두 영수 가능
    const sectCd = GlobalsConstants.sctrValidFormat;
    // 조직코드 : 5자리 모두 영수 가능
    const organCd = GlobalsConstants.orgnCdValidFormat;
    // 세관코드 : 5자리 모두 영수 가능
    const custCd = GlobalsConstants.orgnCdValidFormat;
    // 기관코드 : 5자리 모두 영수 가능
    const ittCd = GlobalsConstants.orgnCdValidFormat;
    // 세관 or 기관코드 : 5자리 모두 영수 가능
    const custIttCd = GlobalsConstants.orgnCdValidFormat;
    // 업체코드(신고인부호) : 문자1자리 + 숫자4자리
    let coCd = '([A-Z]{1})([0-9]{4})';
    if(controlValue!.startsWith('FD')){
      coCd = '([A-Z]{1})([A-Z0-9]{4})';
    }
    // 국가코드 : 문자2자리
    const cntyCd = '([A-Z]{2})';
    // 지역코드 : 5자리 모두 문자
    const regnCd = '([A-Z]{5})';
    // 채널 : I, E, G, U
    const chnl = '([IEGU]{1})';
    // 구분 : 영문 대문자
    const div = '([A-Z]{1})';
    // 년도
    const year = '([0-9]{4})';
    // 일련번호2
    const serial2 = '([0-9]{2})';
    // 일련번호3
    const serial3 = '([0-9]{3})';
    // 일련번호4
    const serial4 = '([0-9]{4})';
    // 일련번호6
    const serial6 = '([0-9]{6})';
    // 일련번호7
    const serial7 = '([0-9]{7})';
    // 일련번호9
    const serial9 = '([0-9]{9})';
    // 일련번호12
    const serial12 = '([0-9]{12})';
    // MRN : 업체코드(AN5)+년도(N4)+일련번호(N6)
    const mrn = coCd + year + serial6;
    // MSN : 숫자4자리
    const msn = '([0-9]{4})';
    // HSN : 숫자3자리
    const hsn = '([0-9]{3})';
    // 운항등록번호 : 업체코드(AN5)+년도(N4)+일련번호(N6)
    const slngRgsrNo = coCd + year + serial6;

    // 년도월일
    const yearmmdd = '([0-9]{8})';

    let ptnStr = '';
    let ptnLen = 19; // 19자리가 아닌 패턴은 개별 세팅


    switch(ptn){
      /*case 'clr001' :
        // 참조번호 : 신고인부호(an5) + 년도(n4) + 문서구별코드(DAU) + 일련번호(n6) + 채널(A1) : H0001-2018-DAU-000001-E
        // (2020.01.28 변경) 신고인부호(an5) + 년도(n4) + 문서구별코드(A3) + 일련번호(n6) + 구분(A1) : H0001-2018-SAD-000001-P
        // ptnStr = coCd + year + '([D][A][U])' + serial6 + chnl;
        ptnStr = coCd + year + docTp + serial6 + div;
        break;
      case 'clr002' :
        // SAD번호 : 섹터코드(an5)+년도(n4)+문서구별코드(a3)+일련번호(n6) + 구분(A1) : SDLT1-2018-IMA-000001-I
        ptnStr = sectCd + year + docTp + serial6 + div;
        break;*/
      /*case 'col001' :
        // 고지서번호 : 세관코드(a5)+년도(n4)+문서구별코드(an3)+일련번호(n6)+채널(a1) : CMDP2-2018-AMD-000001-I
        ptnStr = custCd + year + docTp + serial6 + chnl;
        break;*/
      /*case 'cag001' :
        // 적하목록관리번호 : 업체코드(AN5)+년도(N4)+문서구별코드(CAG)+일련번호(N6) + 채널(A1) : A0001-2018-CAG-000001-I
        ptnStr = coCd + year + '([C][A][G])' + serial6 + chnl;
        break;*/
      case 'cagMgmtNo' :
        // 화물관리번호 : MRN(an15) + MSN(an4) : A00012018000001-0001
        ptnStr = mrn + msn;
        ptnLen = 19;
        break;
      case 'cagMgmtNo22' :
        // 화물관리번호 : MRN(an15) + MSN(an4) + HSN(an3) : A00012018000001-0001-001
        ptnStr = mrn + msn + hsn;
        ptnLen = 22;
        break;
      case 'cagMgmtNoOrg' :
        // 화물관리번호(재고용) : 조직코드(AN5)+년도(N4)+일련번호(N6) + '-' + MSN(an4)
        ptnStr = organCd + year + serial6 + msn;
        ptnLen = 19;
        break;
      case 'hblRgsrNo' :
        // HBL등록번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        ptnStr = mrn + serial4;
        break;
      case 'dpgeRqstNo' :
        // 적출신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        ptnStr = mrn + serial4;
        break;
      case 'dpgeRprtNo' :
        // 적출보고번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        ptnStr = mrn + serial4;
        break;
      case 'mnfsMdfyRqstNo' :
        // 적하목록정정신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        ptnStr = mrn + '([A-Z0-9]{1})' + serial3;
        break;
      case 'lstCsclRqstNo' :
        // 목록통관신청번호 : MRN(an15) + 일련번호(n2) : A00012018000001-01
        ptnStr = mrn + serial2;
        ptnLen = 17;
        break;
      case 'ldunRqstNo' :
        // 하역신청번호 : MRN(an15) + 일련번호(n2) : A00012018000001-01
        ptnStr = mrn + serial2;
        ptnLen = 17;
        break;
      case 'ldunRprtNo' :
        // 하역보고번호 : MRN(an15) + 일련번호(n2) : A00012018000001-01
        ptnStr = mrn + serial2;
        ptnLen = 17;
        break;
      case 'loadRqstNo' :
        // 적재신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        ptnStr = mrn + serial4;
        break;
      case 'slngRgsrNo' :
        // 운항등록번호 : 업체코드(AN5)+년도(N4)+일련번호(N6) : A00012018000001
        ptnStr = slngRgsrNo;
        ptnLen = 15;
        break;
      case 'loadModyRqstNo' :
        // 적재정정신청번호 : 운항등록번호(an15) + 일련번호(n4) : A00012018000001-0001
        ptnStr = slngRgsrNo + serial4;
        break;
      case 'loadRprtNo' :
        // 적재보고번호 : 운항등록번호(an15) + 일련번호(n2) : A00012018000001-01
        ptnStr = slngRgsrNo + serial2;
        ptnLen = 17;
        break;
      case 'trnhRqstNo' :
        // 환적신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        ptnStr = mrn + serial4;
        break;
      case 'cntrNo' :
        // 소유자코드(영문4) + 일련번호(숫자6) + 체크번호(숫자1)
        ptnStr = '([A-Z]{4})([0-9]{6})([0-9]{1})';
        ptnLen = 11;
        break;
      case 'etc001' :
        // 기타채번 : 조직코드(AN5)+년도(N4)+문서구별코드(A3)+일련번호(n6)+채널(a1)
        // 2개 이상의 채번형식을 갖는 문자열에 적용
        ptnStr = organCd + year + '([A-Z]{3})' + serial6 + chnl;
        break;
      case 'sctrCd' :
        ptnStr = sectCd;
        ptnLen = 4;
        break;
      case 'cstmCd' :
        ptnStr = custCd;
        ptnLen = 3;
        break;
      default : break;
    }
    if(ptnStr){
      const pattern = new RegExp(ptnStr, 'g');
      return {'pattern': pattern, 'ptnLen': ptnLen};
    }else{
      return this.getSrnoGsn(ptn, controlValue);
    }
  }

  private static srnoGsnList = LocalStorageUtil.loadLocal('srnoGsnList');

  private static getSrnoGsn(pattern: string, value?: string) {
    const srnoGsnVo = this.srnoGsnList.find((item: any) => item.gsnCd === pattern.toUpperCase());
    if(!srnoGsnVo){
      return {'pattern': null, 'ptnLen': 0};
    }
    // const regExp = /\((.*?)\)/g; // 괄호 포함 추출
    const regExp = /(?<=\()(.+?)(?=\))/g; // 괄호 없이 추출
    const srnoSytmCnArr: Array<string> = srnoGsnVo.srnoSytmCn.match(regExp);
    
    let ptnStr = '';
    let ptnLen = 0;
    srnoSytmCnArr.forEach(item => {
      item = item.toUpperCase();
      const strTp = item.replace(/[0-9]/g, ''); // 숫자 삭제
      const lenTp = Number(item.replace(strTp, '')); // 문자부 삭제

      if(strTp === 'N'){
        ptnStr += `([0-9]{${lenTp}})`;
        ptnLen += lenTp;
      }else if(strTp === 'A'){
        ptnStr += `([A-Z]{${lenTp}})`;
        ptnLen += lenTp;
      }else if(strTp === 'AN'){
        // ptnStr += `([A-Z]{1})([A-Z0-9]{${lenTp-1}})`;
        ptnStr += `([A-Z0-9]{${lenTp}})`;
        ptnLen += lenTp;
      }else{
        let charPattern = '('; // '([W][R][T])'
        for(let i=0; i<item.length; i++){
          charPattern += `[${item.charAt(i)}]`;
        }
        charPattern += ')';
        ptnStr += charPattern;
        ptnLen += item.length;
      }
    });
    const patternType = new RegExp(ptnStr, 'g');
    return {'pattern': patternType, 'ptnLen': ptnLen};
  }

}
