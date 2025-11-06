import { Injectable } from '@angular/core';
import { LoginVo } from '../model/LoginVo';
import { LoginUserInfoVo } from '../model/login-user-info-vo';
import { ObjectUtil } from 'cmm-lib';
import * as i0 from "@angular/core";
import * as i1 from "cmm-lib";
/**
 * Service de connexion
 * !==로그인 서비스==!
 *
 * KyouOhk Ahn
 */
class CmmLoginService {
    // public chgSession = new Subject<any>();
    constructor(cmmGateway, cmmShareService) {
        this.cmmGateway = cmmGateway;
        this.cmmShareService = cmmShareService;
        /** Vérifier Connexion O/N !==로그인 여부==! */
        this.isLogin = false;
        /** Consulter les informations de connexion  !==로그인 정보==! */
        this.loginVo = new LoginVo();
        this._loginUserInfoVo = new LoginUserInfoVo();
    }
    /**
     * Configurer une valeur actuelle du menu supérieur
     * !==current TopMenu setting==!
     */
    set loginUserInfoVo(vo) {
        if (!ObjectUtil.isEqual(vo, this._loginUserInfoVo)) {
            this._loginUserInfoVo = vo;
            this.cmmShareService.chgSession.next(vo);
        }
    }
    /**
     * Charger une valeur actuelle du menu supérieur
     * !==current TopMenu getting==!
     */
    get loginUserInfoVo() {
        return this._loginUserInfoVo;
    }
    /**
     * Traitement 'se connecter'
     * !==로그인 처리==!
     */
    actionLogin(loginVo) {
        return this.cmmGateway.post('uat/uia/actionLogin_ex.do', loginVo);
    }
    /**
     * Traitement 'se déconnecter'
     * !==로그아웃 처리==!
     */
    actionLogout(loginVo) {
        return this.cmmGateway.post('security/logout/logout.do', loginVo);
    }
    /**
     * Vérifier le statut de connexion et les rôles
     * !==Session Gard에서 라우팅시 로그인 상태 및 권한여부 체크==!
     */
    checkLogin() {
        return this.cmmGateway.get('security/login/loginChk_ex.do');
    }
    /**
     * Demander le changement des informations de session au serveur lors de la modification des informations personnelles et du changement de la langue
     * !==개인정보 변경 및 언어변경시 서버에 세션정보 변경을 요청==!
     */
    changeLogin(loginVo) {
        return this.cmmGateway.post('security/authentication/dicesChangeLogin_ex.do', loginVo);
    }
    /**
     * Rechercher ID
     * !==ID 찾기==!
     */
    selectLoginId(loginVo) {
        return this.cmmGateway.post('com/login/selectLoginId_ex.do', loginVo);
    }
    /**
     * Réinitialiser le mot de passe
     * !==Password 초기화==!
     */
    updateResetPwd(loginVo) {
        return this.cmmGateway.post('com/login/updateResetPwd_ex.do', loginVo);
    }
    /**
     * Vérifier le mot de passe
     * !==비밀번호 확인==!
     */
    confirmPwdChk(searchVo) {
        return this.cmmGateway.post('com/login/confirmPwdChk.do', searchVo);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "16.1.4", ngImport: i0, type: CmmLoginService, deps: [{ token: i1.CmmGatewayService }, { token: i1.CmmShareService }], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "16.1.4", ngImport: i0, type: CmmLoginService, providedIn: 'root' }); }
}
export { CmmLoginService };
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "16.1.4", ngImport: i0, type: CmmLoginService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root'
                }]
        }], ctorParameters: function () { return [{ type: i1.CmmGatewayService }, { type: i1.CmmShareService }]; } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY21tLWxvZ2luLnNlcnZpY2UuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyJjbW0tbG9naW4uc2VydmljZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxPQUFPLEVBQUUsVUFBVSxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBRzNDLE9BQU8sRUFBRSxPQUFPLEVBQUUsTUFBTSxrQkFBa0IsQ0FBQztBQUMzQyxPQUFPLEVBQUUsZUFBZSxFQUFFLE1BQU0sNkJBQTZCLENBQUM7QUFDOUQsT0FBTyxFQUFFLFVBQVUsRUFBRSxNQUFNLFNBQVMsQ0FBQzs7O0FBRXJDOzs7OztHQUtHO0FBQ0gsTUFHYSxlQUFlO0lBUTFCLDBDQUEwQztJQUUxQyxZQUNTLFVBQTZCLEVBQzdCLGVBQWlDO1FBRGpDLGVBQVUsR0FBVixVQUFVLENBQW1CO1FBQzdCLG9CQUFlLEdBQWYsZUFBZSxDQUFrQjtRQVYxQywwQ0FBMEM7UUFDbkMsWUFBTyxHQUFHLEtBQUssQ0FBQztRQUN2Qiw0REFBNEQ7UUFDckQsWUFBTyxHQUFZLElBQUksT0FBTyxFQUFFLENBQUM7UUFDaEMscUJBQWdCLEdBQW9CLElBQUksZUFBZSxFQUFFLENBQUM7SUFPOUQsQ0FBQztJQUVMOzs7T0FHRztJQUNILElBQUksZUFBZSxDQUFDLEVBQW1CO1FBQ3JDLElBQUcsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLEVBQUUsRUFBRSxJQUFJLENBQUMsZ0JBQWdCLENBQUMsRUFBQztZQUNoRCxJQUFJLENBQUMsZ0JBQWdCLEdBQUcsRUFBRSxDQUFDO1lBQzNCLElBQUksQ0FBQyxlQUFlLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQztTQUMxQztJQUNILENBQUM7SUFFRDs7O09BR0c7SUFDSCxJQUFJLGVBQWU7UUFDakIsT0FBTyxJQUFJLENBQUMsZ0JBQWdCLENBQUM7SUFDL0IsQ0FBQztJQUVEOzs7T0FHRztJQUNJLFdBQVcsQ0FBQyxPQUFnQjtRQUNqQyxPQUFPLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLDJCQUEyQixFQUFFLE9BQU8sQ0FBQyxDQUFDO0lBQ3BFLENBQUM7SUFFRDs7O09BR0c7SUFDSSxZQUFZLENBQUMsT0FBZ0I7UUFDbEMsT0FBTyxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQywyQkFBMkIsRUFBRSxPQUFPLENBQUMsQ0FBQztJQUNwRSxDQUFDO0lBRUQ7OztPQUdHO0lBQ0ksVUFBVTtRQUNmLE9BQU8sSUFBSSxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsK0JBQStCLENBQUMsQ0FBQztJQUM5RCxDQUFDO0lBRUQ7OztPQUdHO0lBQ0ksV0FBVyxDQUFDLE9BQWdCO1FBQ2pDLE9BQU8sSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsZ0RBQWdELEVBQUUsT0FBTyxDQUFDLENBQUM7SUFDekYsQ0FBQztJQUVEOzs7T0FHRztJQUNJLGFBQWEsQ0FBQyxPQUFnQjtRQUNuQyxPQUFPLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLCtCQUErQixFQUFFLE9BQU8sQ0FBQyxDQUFDO0lBQ3hFLENBQUM7SUFFRDs7O09BR0c7SUFDSSxjQUFjLENBQUMsT0FBZ0I7UUFDcEMsT0FBTyxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxnQ0FBZ0MsRUFBRSxPQUFPLENBQUMsQ0FBQztJQUN6RSxDQUFDO0lBRUQ7OztPQUdHO0lBQ0ksYUFBYSxDQUFDLFFBQXlCO1FBQzVDLE9BQU8sSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsNEJBQTRCLEVBQUUsUUFBUSxDQUFDLENBQUM7SUFDdEUsQ0FBQzs4R0F4RlUsZUFBZTtrSEFBZixlQUFlLGNBRmQsTUFBTTs7U0FFUCxlQUFlOzJGQUFmLGVBQWU7a0JBSDNCLFVBQVU7bUJBQUM7b0JBQ1YsVUFBVSxFQUFFLE1BQU07aUJBQ25CIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgSW5qZWN0YWJsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xyXG5pbXBvcnQgeyBDbW1HYXRld2F5U2VydmljZSB9IGZyb20gJ2NtbS1saWInO1xyXG5pbXBvcnQgeyBDbW1TaGFyZVNlcnZpY2UgfSBmcm9tICdjbW0tbGliJztcclxuaW1wb3J0IHsgTG9naW5WbyB9IGZyb20gJy4uL21vZGVsL0xvZ2luVm8nO1xyXG5pbXBvcnQgeyBMb2dpblVzZXJJbmZvVm8gfSBmcm9tICcuLi9tb2RlbC9sb2dpbi11c2VyLWluZm8tdm8nO1xyXG5pbXBvcnQgeyBPYmplY3RVdGlsIH0gZnJvbSAnY21tLWxpYic7XHJcblxyXG4vKipcclxuICogU2VydmljZSBkZSBjb25uZXhpb25cclxuICogIT0966Gc6re47J24IOyEnOu5hOyKpD09IVxyXG4gKlxyXG4gKiBLeW91T2hrIEFoblxyXG4gKi9cclxuQEluamVjdGFibGUoe1xyXG4gIHByb3ZpZGVkSW46ICdyb290J1xyXG59KVxyXG5leHBvcnQgY2xhc3MgQ21tTG9naW5TZXJ2aWNlIHtcclxuXHJcbiAgLyoqIFbDqXJpZmllciBDb25uZXhpb24gTy9OICE9PeuhnOq3uOyduCDsl6zrtoA9PSEgKi9cclxuICBwdWJsaWMgaXNMb2dpbiA9IGZhbHNlO1xyXG4gIC8qKiBDb25zdWx0ZXIgbGVzIGluZm9ybWF0aW9ucyBkZSBjb25uZXhpb24gICE9PeuhnOq3uOyduCDsoJXrs7Q9PSEgKi9cclxuICBwdWJsaWMgbG9naW5WbzogTG9naW5WbyA9IG5ldyBMb2dpblZvKCk7XHJcbiAgcHJpdmF0ZSBfbG9naW5Vc2VySW5mb1ZvOiBMb2dpblVzZXJJbmZvVm8gPSBuZXcgTG9naW5Vc2VySW5mb1ZvKCk7XHJcblxyXG4gIC8vIHB1YmxpYyBjaGdTZXNzaW9uID0gbmV3IFN1YmplY3Q8YW55PigpO1xyXG5cclxuICBjb25zdHJ1Y3RvcihcclxuICAgIHB1YmxpYyBjbW1HYXRld2F5OiBDbW1HYXRld2F5U2VydmljZSxcclxuICAgIHB1YmxpYyBjbW1TaGFyZVNlcnZpY2U/OiBDbW1TaGFyZVNlcnZpY2VcclxuICApIHsgfVxyXG5cclxuICAvKipcclxuICAgKiBDb25maWd1cmVyIHVuZSB2YWxldXIgYWN0dWVsbGUgZHUgbWVudSBzdXDDqXJpZXVyXHJcbiAgICogIT09Y3VycmVudCBUb3BNZW51IHNldHRpbmc9PSFcclxuICAgKi9cclxuICBzZXQgbG9naW5Vc2VySW5mb1ZvKHZvOiBMb2dpblVzZXJJbmZvVm8pe1xyXG4gICAgaWYoIU9iamVjdFV0aWwuaXNFcXVhbCh2bywgdGhpcy5fbG9naW5Vc2VySW5mb1ZvKSl7XHJcbiAgICAgIHRoaXMuX2xvZ2luVXNlckluZm9WbyA9IHZvO1xyXG4gICAgICB0aGlzLmNtbVNoYXJlU2VydmljZS5jaGdTZXNzaW9uLm5leHQodm8pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogQ2hhcmdlciB1bmUgdmFsZXVyIGFjdHVlbGxlIGR1IG1lbnUgc3Vww6lyaWV1clxyXG4gICAqICE9PWN1cnJlbnQgVG9wTWVudSBnZXR0aW5nPT0hXHJcbiAgICovXHJcbiAgZ2V0IGxvZ2luVXNlckluZm9Wbygpe1xyXG4gICAgcmV0dXJuIHRoaXMuX2xvZ2luVXNlckluZm9WbztcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIFRyYWl0ZW1lbnQgJ3NlIGNvbm5lY3RlcidcclxuICAgKiAhPT3roZzqt7jsnbgg7LKY66asPT0hXHJcbiAgICovXHJcbiAgcHVibGljIGFjdGlvbkxvZ2luKGxvZ2luVm86IExvZ2luVm8pe1xyXG4gICAgcmV0dXJuIHRoaXMuY21tR2F0ZXdheS5wb3N0KCd1YXQvdWlhL2FjdGlvbkxvZ2luX2V4LmRvJywgbG9naW5Wbyk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBUcmFpdGVtZW50ICdzZSBkw6ljb25uZWN0ZXInXHJcbiAgICogIT0966Gc6re47JWE7JuDIOyymOumrD09IVxyXG4gICAqL1xyXG4gIHB1YmxpYyBhY3Rpb25Mb2dvdXQobG9naW5WbzogTG9naW5Wbyl7XHJcbiAgICByZXR1cm4gdGhpcy5jbW1HYXRld2F5LnBvc3QoJ3NlY3VyaXR5L2xvZ291dC9sb2dvdXQuZG8nLCBsb2dpblZvKTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIFbDqXJpZmllciBsZSBzdGF0dXQgZGUgY29ubmV4aW9uIGV0IGxlcyByw7RsZXNcclxuICAgKiAhPT1TZXNzaW9uIEdhcmTsl5DshJwg65287Jqw7YyF7IucIOuhnOq3uOyduCDsg4Htg5wg67CPIOq2jO2VnOyXrOu2gCDssrTtgaw9PSFcclxuICAgKi9cclxuICBwdWJsaWMgY2hlY2tMb2dpbigpe1xyXG4gICAgcmV0dXJuIHRoaXMuY21tR2F0ZXdheS5nZXQoJ3NlY3VyaXR5L2xvZ2luL2xvZ2luQ2hrX2V4LmRvJyk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBEZW1hbmRlciBsZSBjaGFuZ2VtZW50IGRlcyBpbmZvcm1hdGlvbnMgZGUgc2Vzc2lvbiBhdSBzZXJ2ZXVyIGxvcnMgZGUgbGEgbW9kaWZpY2F0aW9uIGRlcyBpbmZvcm1hdGlvbnMgcGVyc29ubmVsbGVzIGV0IGR1IGNoYW5nZW1lbnQgZGUgbGEgbGFuZ3VlXHJcbiAgICogIT096rCc7J247KCV67O0IOuzgOqyvSDrsI8g7Ja47Ja067OA6rK97IucIOyEnOuyhOyXkCDshLjshZjsoJXrs7Qg67OA6rK97J2EIOyalOyyrT09IVxyXG4gICAqL1xyXG4gIHB1YmxpYyBjaGFuZ2VMb2dpbihsb2dpblZvOiBMb2dpblZvKXtcclxuICAgIHJldHVybiB0aGlzLmNtbUdhdGV3YXkucG9zdCgnc2VjdXJpdHkvYXV0aGVudGljYXRpb24vZGljZXNDaGFuZ2VMb2dpbl9leC5kbycsIGxvZ2luVm8pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogUmVjaGVyY2hlciBJRFxyXG4gICAqICE9PUlEIOywvuq4sD09IVxyXG4gICAqL1xyXG4gIHB1YmxpYyBzZWxlY3RMb2dpbklkKGxvZ2luVm86IExvZ2luVm8pe1xyXG4gICAgcmV0dXJuIHRoaXMuY21tR2F0ZXdheS5wb3N0KCdjb20vbG9naW4vc2VsZWN0TG9naW5JZF9leC5kbycsIGxvZ2luVm8pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogUsOpaW5pdGlhbGlzZXIgbGUgbW90IGRlIHBhc3NlXHJcbiAgICogIT09UGFzc3dvcmQg7LSI6riw7ZmUPT0hXHJcbiAgICovXHJcbiAgcHVibGljIHVwZGF0ZVJlc2V0UHdkKGxvZ2luVm86IExvZ2luVm8pe1xyXG4gICAgcmV0dXJuIHRoaXMuY21tR2F0ZXdheS5wb3N0KCdjb20vbG9naW4vdXBkYXRlUmVzZXRQd2RfZXguZG8nLCBsb2dpblZvKTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIFbDqXJpZmllciBsZSBtb3QgZGUgcGFzc2VcclxuICAgKiAhPT3ruYTrsIDrsojtmLgg7ZmV7J24PT0hXHJcbiAgICovXHJcbiAgcHVibGljIGNvbmZpcm1Qd2RDaGsoc2VhcmNoVm86IExvZ2luVXNlckluZm9Wbyl7XHJcbiAgICByZXR1cm4gdGhpcy5jbW1HYXRld2F5LnBvc3QoJ2NvbS9sb2dpbi9jb25maXJtUHdkQ2hrLmRvJywgc2VhcmNoVm8pO1xyXG4gIH1cclxufVxyXG4iXX0=