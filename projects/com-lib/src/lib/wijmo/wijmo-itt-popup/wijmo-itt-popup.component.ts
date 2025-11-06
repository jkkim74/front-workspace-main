import { Component, OnInit, Input } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';

import { StringUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { WijmoCmmBasePopup } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';

import { ComPopupService } from '../../services/com-popup.service';
import { ComIttPopupComponent } from '../../popup/com-itt-popup/com-itt-popup.component';
import { ComIttVo } from '../../model/com-itt-vo';

/**
 * Company Popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-itt-popup',
  templateUrl: './wijmo-itt-popup.component.html',
  styleUrls: ['./wijmo-itt-popup.component.css']
})
export class WijmoIttPopupComponent extends WijmoCmmBasePopup implements OnInit {
  /** input size */
  @Input() public inputSize = 120;

  constructor(
    private localeService: CmmLocaleService,
    private comPopupService: ComPopupService,
    private modalService: BsModalService
  ) {
    super();
  }

  override ngOnInit() {
    super.ngOnInit();
  }

  public click_wijmoPopup(cmp: CmmModalSelectComponent){
    this.popupRef = this.modalService.show(ComIttPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.checkClosePopup(this.popupRef!)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          this.cell.item[this.cell.col.binding] = outputParam.ittCd; // cell value setting
          cmp.value = outputParam.ittCd;
          cmp.valueNm = outputParam.ittNm;
        }
        subscription.unsubscribe();
        this.cellEditEnded();
      }
    });
  }

  public event_changewijmoPopup(cmp: CmmModalSelectComponent){
    if(!this.chkInitValue(cmp)){
      return;
    }

    if(this.codeOnly){
      return;
    }

    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      return;
    }

    if(cmp.value.length >= 3) {
      const comIttVo:ComIttVo = new ComIttVo();
      comIttVo.ittCd = cmp.value;
      this.comPopupService.selectComIttNm(comIttVo).subscribe(res => {
        if(ObjectUtil.isNotEmpty(res.ittNm)) {
          cmp.valueNm = res.ittNm;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

}
