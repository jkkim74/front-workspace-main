import { Injectable, Injector } from '@angular/core';
import { CmmCodeService } from 'cmm-lib';

@Injectable({
  providedIn: 'root'
})
export class SmpCompImportService {

  constructor(
    private cmmCodeService: CmmCodeService,
    private injector: Injector
  ) { }

  /**
   * Component import
   * @param viewId 
   * @returns 
   */
   public async importComponent(viewId: string) {
    let viewComponent: any = null;
    let resolveService: any;
    let params: Array<any> = [];
    switch(viewId){
      case 'SmpLoadGridComponent':
        await import('../shared/component/smp-load-grid/smp-load-grid.component').then(mod => {
          viewComponent = mod.SmpLoadGridComponent;
          resolveService = mod.SmpLoadGridResolveService;
        });
        params = [CmmCodeService]; 
        break;
      case 'SmpLoadDetlComponent':
        await import('../shared/component/smp-load-detl/smp-load-detl.component').then(mod => {
          viewComponent = mod.SmpLoadDetlComponent;
          resolveService = mod.SmpLoadDetlResolveService;
        }); 
        params = [CmmCodeService]; 
        break;
      case 'SmpGrid002Component':
        await import('../grid/smp-grid002/smp-grid002.component').then(mod => {
          viewComponent = mod.SmpGrid002Component;
          resolveService = mod.SmpGrid002ResolveService;
        }); 
        params = [CmmCodeService]; 
        break;
      default: break;
    }
    
    if(resolveService){
      let resolveParam: Array<any> = [];
      for (let i = 0; i < params.length; i++) {
        resolveParam.push(this.injector.get<any>(params[i]));
      }
      const resolve = new resolveService(...resolveParam);
      await resolve.resolve(null, null);
    }
    
    return viewComponent;
  }
}
