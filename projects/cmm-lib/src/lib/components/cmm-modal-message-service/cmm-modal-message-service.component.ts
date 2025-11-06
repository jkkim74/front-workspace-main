import { Component, OnInit, AfterViewInit, ViewChild, OnDestroy } from '@angular/core';
// import { BsModalRef } from 'ngx-bootstrap/modal/modal-options.class';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { StringUtil } from '../../utils/StringUtil';
import { CmmLocaleService } from '../../services/cmm-locale.service';
import { CmmInjector } from '../../cmm-lib.module';

/**
 * Composant Message Modal
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'cmm-modal-message-service',
  templateUrl: './cmm-modal-message-service.component.html',
  styleUrls: ['./cmm-modal-message-service.component.css']
})
export class CmmModalMessageServiceComponent implements OnInit, AfterViewInit, OnDestroy {
  /** Titre */
  public title: string = '';
  /** Popup Title - screen ID */
  public scrnId = StringUtil.getScrnId(this.constructor.name).toUpperCase();
  /** message */
  public message: string = '';
  /**
   * couleur de la fenêtre de message
   * primary : Guide de l'utilisateur !==사용자 안내==!
   * info : Traitement et résultats !==처리 여부 및 결과==!
   * success : Inutilisé !==미사용==!
   * warning : validation
   * danger : Gestion des erreurs !==에러처리==!
   */
  public modalStatus = 'info';
  public modalSize = ''; // modal-dialog
  public confirmYn = false;
  public list: any[] = [];
  // @ViewChild('modalBody') private modalBody: HTMLElement;

  constructor(
    public bsModalRef: BsModalRef,
    public localeService: CmmLocaleService
  ) { }

  ngOnInit() {
    this.message = this.localeService.messageformat(this.message);
    this.title = this.localeService.translate(this.title);

  }

  ngAfterViewInit() {
    // this.modalBody.innerHTML = '<span>' + this.message + '<span><br><span>aaa</span>';
  }

  ngOnDestroy(){
    this.bsModalRef.content.closePopup = this.scrnId;
  }

  /**
   * fermer modal
   */
  public click_Close(event: any){
    this.bsModalRef.content.closePopup = this.scrnId;
    this.bsModalRef.hide();
  }

  /**
   * Définissez la valeur à envoyer au composant parent et fermez la fenêtre modale.
   */
  public click_Confirm(event: any){
    this.bsModalRef.content.confirm = true;
    this.bsModalRef.content.closePopup = this.scrnId;
    this.bsModalRef.hide();
  }

}
