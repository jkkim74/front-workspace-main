import { Component, OnInit, ElementRef, HostListener } from '@angular/core';
import { PageHeaderVo } from 'cmm-lib';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmLocaleService, LocaleConstants } from 'cmm-lib';
import { SafeResourceUrl, DomSanitizer } from '@angular/platform-browser';
import { ObjectUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmShareService } from 'cmm-lib';

/**
 * Ecran appel du dialogue du certificat électronique
 * !==공인인증서 다이얼로그 호출 화면==!
 *
 *
 */
@Component({
  selector: 'cmm-certlogin',
  templateUrl: './cmm-certlogin.component.html',
  styleUrls: ['./cmm-certlogin.component.css']
})
export class CmmCertloginComponent implements OnInit {
  public title = 'B_ATHR_CRTF_LGN'; // Connexion par certificat électronique !==공인인증서 로그인==!
  public scrnId = '';

  public pageHeader: PageHeaderVo = new PageHeaderVo();

  public certUrl: SafeResourceUrl;
  public rgsrYn;
  public lang;
  public url;
  public formUtil: FormUtil;

  @HostListener('window:message', ['$event'])
  onMessage(e){
    let data;
    if(e.data){
      if(JSON.stringify(e.data).indexOf('cmm-certlogin') > 0){
        data = JSON.parse(e.data);
        if(data.type==='cancel'){
          this.click_Close({});
        }else if(data.type==='success'){
          this.bsModalRef.content.confirm = true;
          this.bsModalRef.content.outputParam = data.data;
          this.click_Close({});
        }else if(data.type==='timeout'){
          this.formUtil.modalMessage('warning', 'msg.01283', 'T_CFRM_RSLT');
          this.click_Close({});
        }
      }
    }
  }

  constructor(
    private elRef: ElementRef,
    private bsModalRef: BsModalRef,
    private localeService: CmmLocaleService,
    private sanitizer: DomSanitizer,
    private cmmShareService: CmmShareService,
    private toastr: ToastrService,  // !==Simple Message==!
    private modalService: BsModalService // !==모달 메세지==!
  ) {
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    if(LocaleConstants.locale === 'en-US' || LocaleConstants.locale === 'ko-KR'){
      this.lang = 'EN';
    }else{
      this.lang = 'FR';
    }

    if(ObjectUtil.isNotEmpty(this.rgsrYn) && this.rgsrYn === 'Y'){
      this.url = '/ept/NXS_Regist_ex.do?lang='+this.lang;
    }else if(ObjectUtil.isNotEmpty(this.rgsrYn) && this.rgsrYn === 'M'){
      this.url = '/ept/NXS_Renewal_ex.do?lang='+this.lang;
    }else{
      this.url = '/ept/NXS_Login_ex.do?lang='+this.lang;
    }
    this.certUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);

    this.event_changeLangugeCertUrl();
  }

  /**
   * Modifier l'URL de dialogue box du certificat électronqiue lors qu'il y a des changements de langues
   * !==언어 변경이 있을 경우 공인인증서 dialogue box url 변경처리==!
   */
  public event_changeLangugeCertUrl(){
    this.cmmShareService.chgLangSubj.subscribe(e=>{
      if(LocaleConstants.locale === 'en-US' || LocaleConstants.locale === 'ko-KR'){
        this.lang = 'EN';
      }else{
        this.lang = 'FR';
      }
      if(ObjectUtil.isNotEmpty(this.rgsrYn) && this.rgsrYn === 'Y'){
        this.url = '/ept/NXS_Regist_ex.do?lang='+this.lang;
      }else if(ObjectUtil.isNotEmpty(this.rgsrYn) && this.rgsrYn === 'M'){
        this.url = '/ept/NXS_Renewal_ex.do?lang='+this.lang;
      }else{
        this.url = '/ept/NXS_Login_ex.do?lang='+this.lang;
      }
      this.certUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
    });
  }

  /**
   * Fermer la fenêtre modalité
   * !==모달창을 닫는다.==!
   */
  public click_Close($event){
    this.bsModalRef.content.closePopup = this.scrnId;
    this.bsModalRef.hide();
  }

}
