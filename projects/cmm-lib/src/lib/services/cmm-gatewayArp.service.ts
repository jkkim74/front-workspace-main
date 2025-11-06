import { Injectable, isDevMode } from '@angular/core';
import { LocationStrategy } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, ObservableInput, throwError } from 'rxjs';
import { shareReplay, timeout, map, finalize, catchError } from 'rxjs/operators';

import { ObjectUtil } from '../utils/ObjectUtil';
import { CmmSpinnerService } from './cmm-spinner.service';
import { CmmShareService } from './cmm-share.service';
import { DefaultVo } from '../model/DefaultVo';

import assign from 'lodash/assign';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class CmmGatewayServiceArp {
  /** Request Option */
  private headers: HttpHeaders = new HttpHeaders();
  /** URL prefix */
  private apiUrl: string;
  private userIp = '0.0.0.0';

  /** JSON mapping */
  private JSON_MAPPER_FN = (res: any) => {
    this.spinner.stop();
    // console.log(res.headers);
    if(res.headers){
      if(res.headers.get('ARP-Token')){
        this.cookieService.set('ARP-Token', res.headers.get('ARP-Token'), { path: this.apiUrl, sameSite: 'Strict' });
        this.cookieService.set('ARP-Refresh-Token', res.headers.get('ARP-Refresh-Token'), { path: this.apiUrl, sameSite: 'Strict' });
      }else{
        this.cookieService.set('ARP-Token', '-', { path: this.apiUrl, sameSite: 'Strict' });
        this.cookieService.set('ARP-Refresh-Token', '-', { path: this.apiUrl, sameSite: 'Strict' });
      }
    }

    if(ObjectUtil.isJSON(res['_body'])){
      return res.json();
    }else{
      if(res && res['resultMsg']==='logoutSuccess'){
        throw new Error('DOLOGOUT');
      }else{
        return res.body;
      }
    }
  }

  /**
   * BaseUrl 설정
   */
  constructor(
    private _http: HttpClient,
    private router: Router,
    private location: LocationStrategy,
    private cmmShareService: CmmShareService,
    private spinner: CmmSpinnerService,
    private cookieService: CookieService
  ) {
    const angularBase = location.getBaseHref();
    this.apiUrl = angularBase;
    this.makeDefaultHttpOption();
    /* client IP를 추적하는 부분을 주석처리함.
    this.jsonp.get('//api.ipify.org/?format=jsonp&callback=JSONP_CALLBACK')
    .subscribe((response) => {
      if(ObjectUtil.hasValue(response)){
        this.userIp = response.json().ip;
      }
    });*/
    if(!isDevMode()){
      // this.getIPAddress();
    }
  }

  public getIPAddress(){
    this._http.get("http://api.ipify.org/?format=json").subscribe((res:any)=>{
      this.userIp = res.ip;
    });
  }

  /**
   * Request Header Setting
   */
  public makeDefaultHttpOption() {
    this.headers = this.headers.set('X-Cupia-Api-Token', 'angular-http-transfer');
    this.headers = this.headers.set('Content-Type', 'application/json');
    this.headers = this.headers.set('X-Requested-With', 'XMLHttpRequest');
  }

  public setToken() {
    const dicesToken = this.cookieService.get('ARP-Token');
    const refreshToken = this.cookieService.get('ARP-Refresh-Token');
    this.headers = this.headers.set('ARP-Token', dicesToken? dicesToken : '-');
    this.headers = this.headers.set('ARP-Refresh-Token', refreshToken? refreshToken : '-');
  }

  public filedown(url: string, data: any, timeLimit:number=1800000): Observable<any>{
    this.spinner.start();
    const httpHeaders: HttpHeaders = new HttpHeaders({
      'X-Cupia-Api-Token': 'angular-http-transfer',
      'X-Requested-With': 'XMLHttpRequest'
    });

    return this._http
    .post(`${this.apiUrl}/${url}`, data, { headers: httpHeaders, reportProgress: true, responseType: 'blob' })
    .pipe(
      shareReplay(1),
      timeout(timeLimit),
      finalize(()=>{
        this.spinner.stop();
      }),
      catchError(err => {
        return this.errorHandler(err, this.spinner);
      })
    );
  }

  /**
   * get angular assets file
   */
  public getAssets(url: string, opt?: any): Observable<any> {
    return this._http
      .get(`${this.apiUrl}/angular/assets/${url}`, opt)
      .pipe(
        shareReplay(1),
        catchError(err => {
          return this.errorHandler(err, this.spinner);
        })
      );
  }

  /**
   * get Request
   */
  public get(url: string, opt?: any): Observable<any> {
    this.spinner.start();
    this.setToken();
    let option: any = { headers: this.headers };
    if(opt){
      option = assign(option, opt);
    }
    option.observe = 'response';
    return this._http
      .get(`${this.apiUrl}/${url}`, option)
      .pipe(
        shareReplay(1), // HTTP요청 중복방지
        map(this.JSON_MAPPER_FN),
        finalize(()=>{
          this.spinner.stop();
        }),
        catchError(err => {
          return this.errorHandler(err, this.spinner);
        })
      );
  }

  /**
 * get Request
 */
  public getNoSpin(url: string, opt?: any): Observable<any> {
    // this.spinner.start();
    this.setToken();
    let option: any = { headers: this.headers };
    if (opt) {
      option = assign(option, opt);
    }
    option.observe = 'response';
    return this._http
      .get(`${this.apiUrl}/${url}`, option)
      .pipe(
        shareReplay(1), // HTTP요청 중복방지
        map(this.JSON_MAPPER_FN),
        finalize(() => {
          // this.spinner.stop();
        }),
        catchError(err => {
          return this.errorHandler(err, this.spinner);
        })
      );
  }

  /**
   * post Request
   */
  public post(url: string, data: any, timeLimit:number=1800000): Observable<any> {
    this.spinner.start();
    this.setToken();
    if(url.startsWith('/')){
      url = url.substring(1);
    }
    const startTime = new Date();
    /* = post options =
    headers?: HttpHeaders;
    reportProgress?: boolean;
    params?: HttpParams;
    responseType?: 'arraybuffer' | 'blob' | 'json' | 'text';
    withCredentials?: boolean;
    */
    return this._http
      .post(`${this.apiUrl}/${url}`, data, { headers: this.headers, observe: 'response' })
      .pipe(
        shareReplay(1),
        timeout(timeLimit),
        map(this.JSON_MAPPER_FN),
        finalize(()=>{
          if(!isDevMode()){
            // ------ Request Time을 로깅 ---------
            const elapsedTime = (new Date().getTime() - startTime.getTime()) / 1000;
            let delayLevel = '';
            let logTp = 'request0';
            if(elapsedTime > 20){ // 20초 경과
              delayLevel = '★★';
              logTp = 'request2';
            }else if(elapsedTime > 10){ // 10초 경과
              delayLevel = '★';
              logTp = 'request1';
            }
            let logData = url + '(' + delayLevel + elapsedTime + ')\n';
            const logTime = this.cmmShareService.addLog(logTp, logData);
    
            if(logTp !== 'request0'){ // 10초이상 경과한 request에 대해 was에 로깅 처리
              logData += ObjectUtil.objectToLog(data, true);
              const paramVo = new DefaultVo();
              paramVo.searchKeyword = this.userIp;
              paramVo.searchKeywordFrom =logTime;
              paramVo.searchKeywordTo = logData;
              // this.postNoSpin('com/etc/insertUserLog_ex.do', paramVo).subscribe(()=>{
              // });
            }
          }
        }),
        catchError(err => {
          return this.errorHandler(err, this.spinner);
        })
      );
  }

  /**
   * noSpinner post Request
   */
  public postNoSpin(url: string, data: any): Observable<any> {
    this.setToken();
    return this._http
      .post(`${this.apiUrl}/${url}`, data, { headers: this.headers })
      .pipe(
        shareReplay(1),
        timeout(1800000),
        catchError(err => {
          return this.errorHandler(err, this.spinner);
        })
      );
  }

  /**
   * put Request
   */
  public put(url: string, data: any): Observable<any> {
    return this._http
      .put(`${this.apiUrl}/${url}`, data, { headers: this.headers });
      // .shareReplay();
  }

  /**
   * delete Request
   */
  public delete(url: string): Observable<any> {
    return this._http
      .delete(`${this.apiUrl}/${url}`, { headers: this.headers });
      // .shareReplay();
  }

  /**
   * errorHandler -> cmmErrorHandler
   */
  private errorHandler(error: HttpErrorResponse, pSpinner: CmmSpinnerService): ObservableInput<any> {
    if (this.spinner === undefined && pSpinner !== undefined){
      pSpinner.stop();
    }else{
      this.spinner.stop();
    }
    // console.log(error);
    
    let errObj:any;
    if(error.error){
      errObj = error.error;
      errObj['status'] =  error.status;
    }else{
      errObj = error;
    }
    if (error.status === 200) { // 정상처리되었으나 파싱과정에서 오류
      if(error.url?.indexOf('angular/index.html') !== -1) {
        console.log('=start page(index.html) loaded=');
      }
      return throwError( () => errObj );
    }else if (error.status === 404) {
      // this.router.navigate(['/error404'], {queryParams : {errMsg: error.message} });
      // 데이터 요청의 404에러는 라우팅 하지 않고 메세지 팝업으로 처리
      return throwError( () => errObj );
    }else if (error.status === 401) {
      this.cookieService.delete('ARP-Token');
      this.cookieService.delete('ARP-Refresh-Token');
      return throwError( () => errObj );
    }else {
      // return throwError( () => new Error(errObj) );
      return throwError( () => errObj );
    }
  }

}
