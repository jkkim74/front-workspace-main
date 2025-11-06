import { ArrayUtil } from './ArrayUtil';
import { DateUtil } from './DateUtil';

export class LocalStorageUtil {
  // 동기화할 부모 페이지
  public static getFormItem(
    formName: string,
    childName: string,
    component: any,
    varNames: string[]
  ): any {
    if (!varNames) {
      return;
    }
    const tempLocal = localStorage.getItem('tmpLocal.' + formName);
    let local: any = null;
    if (tempLocal) {
      local = JSON.parse(tempLocal);
      const localForm = local[formName][childName];
      if (localForm) {
        varNames.forEach(e => {
          this.setValue(
            component,
            e,
            this.getValue(local, formName + '.' + childName + '.' + e)
          );
        });
      }
    }
  }

  // 동기화할 부모 페이지
  public static getItemVo(
    formName: string,
    childName: string,
    varNames: string[]
  ): any {
    if (!varNames) {
      return;
    }
    const result: any = {};
    const tempLocal = localStorage.getItem('tmpLocal.' + formName);
    let local: any = null;
    if (tempLocal) {
      local = JSON.parse(tempLocal);
      const localForm = local[formName][childName];
      if (localForm) {
        varNames.forEach(e => {
          this.addProps(
            result,
            formName + '.' + childName + '.' + e,
            this.getValue(local, formName + '.' + childName + '.' + e)
          );
        });
      }
    }
    return result;
  }

  public static setFormItem(
    formName: string,
    childName: string,
    component: any,
    varNames: string[]
  ) {
    if (!varNames) {
      return;
    }
    const tempLocal = localStorage.getItem('tmpLocal.' + formName);
    let local: any = null;
    if (tempLocal) {
      local = JSON.parse(tempLocal);
      varNames.forEach(e => {
        this.addProps(
          local,
          formName + '.' + childName + '.' + e,
          this.getValue(component, e)
        );
      });
      localStorage.setItem('tmpLocal.' + formName, JSON.stringify(local));
    } else {
      const pLocal: any = {};
      pLocal[formName] = {};
      const localForm = (pLocal[formName][childName] = {});
      varNames.forEach(e => {
        localForm[e] = component[e];
      });
      localStorage.setItem('tmpLocal.' + formName, JSON.stringify(pLocal));
    }
  }

  public static removeItem(formName: string) {
    localStorage.removeItem('tmpLocal.' + formName);
  }

  private static setValue(target: any, path, val) {
    if (typeof path === 'string') {
      path = path.split('.');
    }
    let tmpTarget: any = null;
    tmpTarget = target;
    while (path.length > 1) {
      tmpTarget = tmpTarget[path[0]];
      path.shift();
    }
    tmpTarget[path[0]] = val;
  }

  private static getValue(target: any, path) {
    if (typeof path === 'string') {
      path = path.split('.');
    }
    const tmpPath = path[0];
    if (path.length > 1) {
      path.shift();
      return this.getValue(target[tmpPath], path);
    } else {
      return target[path];
    }
  }

  private static addProps(obj, arr, val) {
    if (typeof arr === 'string') {
      arr = arr.split('.');
    }
    obj[arr[0]] = obj[arr[0]] || {};
    const tmpObj = obj[arr[0]];
    if (arr.length > 1) {
      arr.shift();
      this.addProps(tmpObj, arr, val);
    } else {
      if (val !== undefined && val !== null) {
        obj[arr[0]] = val;
      } else {
        obj[arr[0]] = '';
      }
    }
    return obj;
  }

  /**
   * save codeMap to localStorage
   */
  public static saveCodeMap(key: string, codeList:Map<string, any>){
    const strArr: Array<any> = [];
    codeList.forEach((value: any, keyNm: string, map: Map<string, any>) => {
      strArr.push({cdNm:keyNm, cdArr:JSON.stringify(value)});
    });
    localStorage.setItem(key, JSON.stringify(strArr));
  }

  /**
   * load codeMap from localStorage
   */
  public static loadCodeMap(key: string): Map<string, any>{
    const rtnMap: Map<string, any> = new Map<string, any>();
    const strArr: Array<any> = JSON.parse(localStorage.getItem(key) as string);
    if(ArrayUtil.isNotEmpty(strArr)){
      strArr.forEach((value: any,  index: number, array: any[]) => {
        rtnMap.set(value.cdNm, JSON.parse(value.cdArr));
      });
    }
    return rtnMap;
  }

  /**
   * save object to localStorage
   */
  public static saveLocal(key: string, data: any){
    localStorage.setItem(key, JSON.stringify(data));
  }

  /**
   * load object from localStorage
   */
  public static loadLocal(key: string): any{
    const data = JSON.parse(localStorage.getItem(key) as string);
    return data;
  }

  /**
   * remove from localStorage
   */
  public static removeLocal(key: string){
    localStorage.removeItem(key);
  }

  /**
   * check date of save
   */
  public static checkStorage(groupNm: string){
    const today = DateUtil.getToday();
    const saveDate = localStorage.getItem('saveDate' + groupNm);
    if(today === saveDate){ // 당일 저장데이터인 경우
      return true;
    }else{
      localStorage.setItem('saveDate' + groupNm, today);
      // this.removeAll();
      this.removeCdGroup(groupNm);
      return false;
    }
  }

  /**
   * remove locale codeLists from localStorage
   */
   public static removeCdGroup(groupNm: string){
    const localeCd = ['codeList', 'codeNmList', 'currCdList', 'cntyCdList'];
    const individualCd = ['bnkCdList', 'bnkBrnkCdList', 'orgnMgmtCdList'];
    const clriCd = ['clriCstmCdList', 'clriEpcList', 'clriApcList', 'clriBnbnWrhsCdList', 'clriCmdtLoctCdList', 'clriSadVrfc'];
    const logList = ['logList'];

    let codeKeys: Array<any> = [];
    if(groupNm === 'localeCd'){
      codeKeys = localeCd;
    }else if(groupNm === 'comCode'){
      codeKeys.push(localeCd, individualCd);
    }else if(groupNm === 'clriComCode'){
      codeKeys = clriCd;
    }else if(groupNm === 'log'){
      codeKeys = logList;
    }else{
      codeKeys = codeKeys.concat(localeCd, individualCd, clriCd);
    }
    for(let i = 0; i<codeKeys.length; i++){
      localStorage.removeItem(codeKeys[i]);
      localStorage.removeItem(codeKeys[i]+'fr-FR');
      localStorage.removeItem(codeKeys[i]+'en-US');
      localStorage.removeItem(codeKeys[i]+'ko-KR');
      localStorage.removeItem(codeKeys[i]+'es-ES');
      localStorage.removeItem(codeKeys[i]+'ar-DZ');
    }
  }

  /**
   * remove all codeLists from localStorage
   */
   public static removeAll(){
    const codeKeys = [
      'codeList', 'codeNmList', 'currCdList', 'cntyCdList'
      , 'bnkCdList', 'bnkBrnkCdList', 'orgnMgmtCdList'
      , 'clriCstmCdList', 'clriEpcList', 'clriApcList', 'clriBnbnWrhsCdList', 'clriCmdtLoctCdList', 'clriSadVrfc'
      , 'clreDclrSctrCdList', 'clreCstmCdList', 'clreEpcList', 'clreApcList', 'clreBnbnWrhsCdList', 'clreCmdtLoctCdList'
    ];
    for(let i = 0; i<codeKeys.length; i++){
      localStorage.removeItem(codeKeys[i]);
      localStorage.removeItem(codeKeys[i]+'fr-FR');
      localStorage.removeItem(codeKeys[i]+'en-US');
      localStorage.removeItem(codeKeys[i]+'ko-KR');
      localStorage.removeItem(codeKeys[i]+'es-ES');
      localStorage.removeItem(codeKeys[i]+'ar-DZ');
    }
  }

  //------------- SessionStorage ---------------//
  /**
   * save object to sessionStorage
   */
  public static saveSession(key: string, data: any){
    sessionStorage.setItem(key, JSON.stringify(data));
  }

  /**
   * load object from sessionStorage
   */
  public static loadSession(key: string): any{
    const data = JSON.parse(sessionStorage.getItem(key) as string);
    return data;
  }

  /**
   * remove from sessionStorage
   */
  public static removeSession(key: string){
    sessionStorage.removeItem(key);
  }

  //------------- Cookie ---------------//
  /**
   * save object to Cookie
   */
  public static saveCookie(key: string, data: any){
    // const expireDate = DateUtil.addDays(new Date(), 1);
    // document.cookie = key + '=' + JSON.stringify(data) + '; path=/; expires=' + expireDate.toUTCString() + ';';
    document.cookie = key + '=' + data + '; path=/;';
  }

  /**
   * load object from Cookie
   */
  public static loadCookie(key: string): any{
    const value = document.cookie.match('(^|;) ?' + key + '=([^;]*)(;|$)');
    return value? value[2] : null;
  }

  /**
   * remove from Cookie
   */
  public static removeCookie(key: string){
    if(this.loadCookie(key)){
      document.cookie = key+'=; Max-Age=0;'; 
    }
  }
}
