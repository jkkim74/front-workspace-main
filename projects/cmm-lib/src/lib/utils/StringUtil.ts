import { ObjectUtil } from './ObjectUtil';
import { ArrayUtil } from './ArrayUtil';
import { PipeUtil } from './PipeUtil';
import padStart from 'lodash/padStart';
import padEnd from 'lodash/padEnd';

export class StringUtil {

  /**
   Verifies that a value is `null` or an empty string.

   StringUtil.isEmpty(null);            // true
   StringUtil.isEmpty(undefined);       // true
   StringUtil.isEmpty('');              // true
   StringUtil.isEmpty('Adam Hawkins');  // false
   StringUtil.isEmpty('\n\t');          // false
   StringUtil.isEmpty('  ');            // false
   */
  public static isEmpty(value: string|null|undefined): boolean {
    return ObjectUtil.isEmpty(value);
  }

  /**
   Verifies that a value is not `null` or an empty string.

   StringUtil.isNotEmpty(null);            // false
   StringUtil.isNotEmpty(undefined);       // false
   StringUtil.isNotEmpty('');              // false
   StringUtil.isNotEmpty('Adam Hawkins');  // true
   StringUtil.isNotEmpty('\n\t');          // true
   StringUtil.isNotEmpty('  ');            // true
   */
  public static isNotEmpty(value: string|null|undefined): boolean {
    return ObjectUtil.isNotEmpty(value);
  }

  /**
   A value is blank if it is empty or a whitespace string.

   StringUtil.isBlank(null);            // true
   StringUtil.isBlank(undefined);       // true
   StringUtil.isBlank('');              // true
   StringUtil.isBlank('\n\t');          // true
   StringUtil.isBlank('  ');            // true
   StringUtil.isBlank('\n\t Hello');    // false
   StringUtil.isBlank('Hello world');   // false
   */
   public static isBlank(value: string|null|undefined): boolean {
    if(value === null || value === undefined){
      return true;
    }
    value = (value+'').replace(/\s/g, '');
    return StringUtil.isEmpty(value) || value?.match(/\S/) === null;
  }

  /**
   Returns true if the value is not blank

   StringUtil.isNotBlank(null);            // false
   StringUtil.isNotBlank(undefined);       // false
   StringUtil.isNotBlank('');              // false
   StringUtil.isNotBlank('\n\t');          // false
   StringUtil.isNotBlank('  ');            // false
   StringUtil.isNotBlank('\n\t Hello');    // true
   StringUtil.isNotBlank('Hello world');   // true
   */
  public static isNotBlank(value: string|null|undefined): boolean {
    return !StringUtil.isBlank(value);
  }

  /**
   * calculate bytes of text
   *
   * StringUtil.getByteLength('checkText');
   */
  public static getByteLength(s: string, b?: number, i?: number, c?: number){
    // tslint:disable-next-line:no-bitwise curly
    for(b = i = 0; c = s.charCodeAt(i++); b+=c>>11?3:c>>7?2:1);
    return b;
  }

  /**
   * byte to stringFormat
   *
   * StringUtil.byteFormat(byte);
   */
  public static byteFormat(bytes: number, precision?: number) {
		if(bytes === 0){
      return '0 bytes';
    }
    if (precision) precision = 1;
		var units = ['bytes', 'kB', 'MB', 'GB', 'TB', 'PB'];
    var count = Math.floor(Math.log(bytes) / Math.log(1024));
		return (bytes / Math.pow(1024, Math.floor(count))).toFixed(precision) +  ' ' + units[count];
	}

  /**
   * JSON parsing check
   *
   * StringUtil.isJSON('[{}, {}]')
   */
  public static isJSON(str: string): boolean {
    try {
      return (JSON.parse(str) && !!str);
    } catch (e) {
      return false;
    }
  }

  /**
   * Message string format
   *
   * StringUtil.messageFormat('{0}is required.', 'item')
   */
  public static messageFormat(msg: string, param?:any){
    if(ArrayUtil.isEmpty(param)){
      param = [];
    }
    return this.stringformat(msg, ...param);
  }
  public static stringformat(str: string, ...val: string[]) {
    for (let index = 0; index < val.length; index++) {
      str = str.replace(`{${index}}`, val[index]);
    }
    return str;
  }

  /**
	 * 콤마로 분리된 문자열에서 비교문자열을 포함하는 값이 존재하면 true를 리턴하는 메서드
   *
   * splitEqual('A, B, C', 'B') => true
   * splitEqual('A, B, C', 'D') => false
	 */
  public static splitEqual(source: string, compStr: string): boolean {
    let returnVal = false;
    if (this.isBlank(compStr)) {
      returnVal = false;
    } else {
      const splitSource: Array<string> = source.split(',');
      const splitLength: number = splitSource.length;
      for (let i = 0; i < splitLength; i++) {
        if (compStr === splitSource[i].trim()) {
          returnVal = true;
          break;
        }
      }
    }
    return returnVal;
  }

  /**
	 *  replace all instances of the specified string
   *
   * replaceAll('DGD05-2019-VTW-000003-I', '-', '') => DGD052019VTW000003I
	 */
  public static replaceAll(source: string, searchStr: string, replaceStr: string){
    const regStr = new RegExp(searchStr, 'gi');
    return source.replace(regStr, replaceStr);
  }

  /**
	 * replace undefined, null, whitespace To ''
	 */
  public static replaceBlank(source: string){
    if(StringUtil.isBlank(source)){
      return '';
    }else{
      return source;
    }
  }

  /**
	 * string on the left side if it's shorter than length
   *
   * lPad('123', 5, '0') => '00123'
	 */
  public static lPad(value: any, length: number, prefix: string){
    return padStart(value as string, length, prefix);
  }

  /**
	 * string on the right side if it's shorter than length.
   *
   * rPad('abc', 5, '-') => 'abc--'
	 */
  public static rPad(value: string, length: number, sufix: string){
    return padEnd(value, length, sufix);
  }

  /**
   * change seperated string to Camelcase
   * firstUpper : first charator to uppercase
   * seperator : default '-'
   */
  public static toCamelCase(value: string, firstUpper?: boolean, seperator: string='-'):string {
    if(! firstUpper){
      firstUpper = false;
    }
    const strArr = value.toLowerCase().split(seperator);
    for(let i = 0; i<strArr.length; i++){
      strArr[i] = PipeUtil.titlecase(strArr[i]);
    }
    if(! firstUpper){
      strArr[0] = strArr[0].toLowerCase();
    }
    return strArr.join('');
  }

  /**
   * get screenId from Component Name
   */
  public static getScrnId(componentNm: string){
    const strArr: Array<string> = [];
    let char = '';
    componentNm = componentNm.replace('Component', ''); // remove 'Component'
    for(let i = 0; i<componentNm.length; i++){
      char = componentNm.charAt(i);
      if(i > 0 && this.isUpperCase(char)){ // check uppercase
        char = '-' + char;
      }
      if(i > 0 && this.isNumber(char) && !this.isNumber(componentNm.charAt(i-1))){ // check first number
        char = '-' + char;
      }
      if(char){
        strArr.push(char.toLowerCase());
      }
      
    }
    return strArr.join('');
  }

  public static toUpperCase(value: string): string{
    if(value){
      return value.toUpperCase();
    }else{
      return '';
    }
  }

  /**
   * check Uppercase
   */
  public static isUpperCase(value: string): boolean{
    const pattern = /^[A-Z]*$/;
    if(pattern.test(value)){
      return true;
    }else{
      return false;
    }
  }

  /**
   * check number
   */
  public static isNumber(value: string) {
    const pattern = /^[0-9]*$/;
    if(pattern.test(value)){
      return true;
    }else{
      return false;
    }
  }

  /**
   * check string length
   */
  public static checkLength(value:string, len:number): boolean{
    if(value.length === len){
      return true;
    }else{
      return false;
    }
  }

  /**
   * get param array from url
   */
  public static getUrlParam(url: string): Array<any>{
    const rtnParam: Array<any> = [];
    const urlArr = url.split('?');
    if(urlArr.length === 2){
      const urlParams = urlArr[1];
      const paramArr = urlParams.split('&');
      if(paramArr.length > 1){
        let param;
        for(let i = 0; i<paramArr.length; i++){
          param = paramArr[i].split('=');
          rtnParam.push({param: param[0], paramVal: param[1]});
        }
      }else{
        const param = urlParams.split('=');
        rtnParam.push({param: param[0], paramVal: param[1]});
      }
    }else{
      return [];
    }
    return rtnParam;
  }

  /**
   * get screenId from url
   */
  public static getScrnIdFromUrl(url: string): string{
    const urlArr = url.split('/');
    const lastUrl = urlArr[urlArr.length-1];
    const scrnId = 'UI-' + lastUrl.split('?')[0].toUpperCase();
    return scrnId;
  }

  /**
   * Check if you have certain characters
   */
  public static checkHasString(source: string, charArr: Array<string>): boolean{
    let result = false;
    charArr.some((key)=>{
      if(source.indexOf(key) > -1){
        result = true;
        return true; // break
      }
      return false; // continue
    });
    return result;
  }
}
