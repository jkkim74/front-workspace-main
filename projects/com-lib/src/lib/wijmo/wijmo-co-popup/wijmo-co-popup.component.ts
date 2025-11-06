import { Component, OnInit, Input } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';

import { StringUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { WijmoCmmBasePopup } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';

import { ComCoVo } from '../../model/com-co-vo';
import { ComPopupService } from '../../services/com-popup.service';
import { ComCoPopupComponent } from '../../popup/com-co-popup/com-co-popup.component';

/**
 * Company Popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-co-popup',
  templateUrl: './wijmo-co-popup.component.html',
  styleUrls: ['./wijmo-co-popup.component.css']
})
export class WijmoCoPopupComponent extends WijmoCmmBasePopup implements OnInit {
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
    this.popupRef = this.modalService.show(ComCoPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.checkClosePopup(this.popupRef!)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          this.cell.item[this.cell.col.binding] = outputParam.tin; // cell value setting
          cmp.value = outputParam.tin;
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

    const minLen = 13; // 유효값 14자리 이상
    if(cmp.value.length > minLen) {
      const comCoVo:ComCoVo = new ComCoVo();
      comCoVo.tin = cmp.value;
      this.comPopupService.selectComCoNm(comCoVo, false).subscribe(res => {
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
