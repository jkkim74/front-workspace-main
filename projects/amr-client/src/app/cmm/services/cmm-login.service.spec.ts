import { TestBed } from '@angular/core/testing';

import { CmmLoginService } from './cmm-login.service';
import { HttpClient, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LoginVo } from '../model/LoginVo';

describe('CmmLoginService', () => {
  let httpClient: HttpClient;
  let httpTestingController: HttpTestingController;
  let service: CmmLoginService;
  let loginVo: LoginVo = new LoginVo();

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ CmmLoginService ]
    });
    httpClient = TestBed.inject(HttpClient);
    httpTestingController = TestBed.inject(HttpTestingController);
    service = TestBed.inject(CmmLoginService);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('actionLogin', () => {
    service.actionLogin(loginVo).subscribe(res => expect(res).toEqual(res));

    // 해당 메소드의 HTTP서비스 유형을 체크
    const testUrl = '//uat/uia/actionLogin.do';
    const req = httpTestingController.expectOne(testUrl);
    expect(req.request.method).toEqual('POST');
    expect(req.request.body).toEqual(loginVo);

    // 동작 수행
    req.flush(loginVo);
  });

  it('actionLogout', () => {
    service.actionLogout(loginVo).subscribe(res => expect(res).toEqual(res));

    // TEST
    const testUrl = '//security/logout/logout.do';
    const req = httpTestingController.expectOne(testUrl);
    expect(req.request.method).toEqual('POST');
    expect(req.request.body).toEqual(loginVo);
    req.flush(loginVo);
  });

  it('checkLogin', () => {
    service.checkLogin().subscribe(res => expect(res).toEqual(null));

    // TEST
    const testUrl = '//security/login/loginChk.do';
    const req = httpTestingController.expectOne(testUrl);
    expect(req.request.method).toEqual('GET');
    expect(req.request.body).toEqual(null);
    req.flush(null);
  });

  it('changeLogin', () => {
    service.changeLogin(loginVo).subscribe(res => expect(res).toEqual(res));

    // TEST
    const testUrl = '//security/authentication/dicesChangeLogin.do';
    const req = httpTestingController.expectOne(testUrl);
    expect(req.request.method).toEqual('POST');
    expect(req.request.body).toEqual(loginVo);
    req.flush(loginVo);
  });
});
