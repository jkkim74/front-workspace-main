import { Component, OnInit, Input } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';

import { StringUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { WijmoCmmBasePopup } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';

import { ComCoDclrCdVo } from '../../model/com-co-dclr-cd-vo';
import { ComPopupService } from '../../services/com-popup.service';
import { ComCoDclrCdPopupComponent } from '../../popup/com-co-dclr-cd-popup/com-co-dclr-cd-popup.component';

/**
 * Company Declaration Popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-co-dclr-cd-popup',
  templateUrl: './wijmo-co-dclr-cd-popup.component.html',
  styleUrls: ['./wijmo-co-dclr-cd-popup.component.css']
})
export class WijmoCoDclrCdPopupComponent extends WijmoCmmBasePopup implements OnInit {
  /** input size */
  @Input() public inputSize = 60;
  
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
    this.popupRef = this.modalService.show(ComCoDclrCdPopupComponent);
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.checkClosePopup(this.popupRef!)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          this.cell.item[this.cell.col.binding] = outputParam.coDclrCd; // cell value setting
          cmp.value = outputParam.coDclrCd;
          cmp.valueNm = outputParam.coNm;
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
    const minLen = 6; // 유효값 6자리

    if(cmp.value.length === minLen) {
      const comCoDclrCdVo:ComCoDclrCdVo = new ComCoDclrCdVo();
      comCoDclrCdVo.coDclrCd = cmp.value;

      this.comPopupService.selectComCoDclrCdNm(comCoDclrCdVo).subscribe(res => {
        if(ObjectUtil.isNotEmpty(res.coNm)) {
          cmp.valueNm = res.coNm;
        } else {
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      });
    } else {
      cmp.valueNm = '';
    }
  }

}
