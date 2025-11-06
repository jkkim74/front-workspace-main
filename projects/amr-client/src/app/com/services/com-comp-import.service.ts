import { Injectable, Injector } from '@angular/core';
import { CmmCodeService } from 'cmm-lib';

/**
 * Component import
 *
 * Jeong SeungJin
 */
@Injectable({
  providedIn: 'root'
})
export class ComCompImportService {

  constructor(
    private cmmCodeService: CmmCodeService,
    private injector: Injector
  ) { }

  /**
   * Todo import
   */
  public async importTodoComponent(todoBsopTpCd: string) {
    let viewComponent: any = null;
    let resolveService: any;
    let params = [];
    switch (todoBsopTpCd) {
      /*case 'D03': // 적입허가서 검사자 및 승인등록
        await import( '../../potg/te/stfnrqst/potg-0501004s/potg-0501004s.component').then(mod => {
          viewComponent = mod.Potg0501004sComponent;
          resolveService = mod.Potg0501004sResolveService;
        });   
        params = [CmmCodeService]; 
        break;*/
      default: break;
    }

    if (resolveService) {
      let resolveParam = [];
      for (let i = 0; i < params.length; i++) {
        resolveParam.push(this.injector.get<any>(params[i]));
      }
      const resolve = new resolveService(...resolveParam);
      await resolve.resolve(null, null);
    }

    return viewComponent;
  }

  /**
   * 전자결재 import
   */
  public async importElctaprvComponent(aprvBsopTpCd: string) {
    let viewComponent: any = null;
    let resolveService: any;
    let params = [];
    let aprvTpPt = '';
    switch (aprvBsopTpCd) {
      /** 결재구분코드에 따라서 관련 로딩 컴퍼넌트 추가 할 것 */
      case 'D01':
        await import('../../pot/ptmt/cmmn/pot-ptmt0209006/pot-ptmt0209006.component').then(mod => {
          viewComponent = mod.PotPtmt0209006Component;
          resolveService = mod.PotPtmt0209006ResolveService;
        });
        params = [CmmCodeService];
        break;
      default: break;
    }

    if (resolveService) {
      let resolveParam = [];
      for (let i = 0; i < params.length; i++) {
        resolveParam.push(this.injector.get<any>(params[i]));
      }
      const resolve = new resolveService(...resolveParam);
      await resolve.resolve(null, null);
    }

    return { viewComponent: viewComponent, aprvTpPt: aprvTpPt };
  }

  /**
   * Component import: getOpenModaComponentType
   * @param viewId 
   * @returns 
   */
  public async importComponent(viewId: string) {
    let viewComponent: any = null;
    let resolveService: any;
    let params = [];
    switch (viewId) {
      /*case 'Poti0103002sComponent': // 사용자정보 조회
        await import('../../poti/mp/mypage/poti-0103002s/poti-0103002s.component').then(mod => {
          viewComponent = mod.Poti0103002sComponent;
          resolveService = mod.Poti0103002sResolveService;
        }); 
        params = [CmmCodeService]; pot-mypt0103002-d01
        break;*/
      case 'PotMypt0101001Component': // TODO
        await import('../../pot/mypt/mypage/pot-mypt0101001/pot-mypt0101001.component').then(mod => {
          viewComponent = mod.PotMypt0101001Component;
          resolveService = mod.PotMypt0101001ResolveService;
        });
        params = [CmmCodeService];
        break;
      case 'PotMypt0101002Component': // 사용자 개인정보 조회 및 수정
        await import('../../pot/mypt/mypage/pot-mypt0101002/pot-mypt0101002.component').then(mod => {
          viewComponent = mod.PotMypt0101002Component;
          resolveService = mod.PotMypt0101002ResolveService;
        });
        params = [CmmCodeService];
        break;
      case 'PotMypt0101005Component': // Email/SMS 수신 알림
        await import('../../pot/mypt/mypage/pot-mypt0101005/pot-mypt0101005.component').then(mod => {
          viewComponent = mod.PotMypt0101005Component;
          resolveService = mod.PotMypt0101005ResolveService;
        });
        params = [CmmCodeService];
        break;
      case 'MbmtMemberMgrDComponent': // 
        await import('../../pot/rtmt/mbmt/mbmt-member-mgr-d/mbmt-member-mgr-d.component').then(mod => {
          viewComponent = mod.MbmtMemberMgrDComponent;
          resolveService = mod.MbmtMemberMgrDResolveService;
        });
        params = [CmmCodeService];
        break;
      default: break;
    }

    if (resolveService) {
      let resolveParam = [];
      for (let i = 0; i < params.length; i++) {
        resolveParam.push(this.injector.get<any>(params[i]));
      }
      const resolve = new resolveService(...resolveParam);
      await resolve.resolve(null, null);
    }

    return viewComponent;
  }
}
