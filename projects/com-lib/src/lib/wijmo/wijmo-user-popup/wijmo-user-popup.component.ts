import { Component, OnInit, Input } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';

import { StringUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { WijmoCmmBasePopup } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';

import { ComCoVo } from '../../model/com-co-vo';
import { ComPopupService } from '../../services/com-popup.service';
import { ComUserPopupComponent } from '../../popup/com-user-popup/com-user-popup.component';
import { ComMemberVo } from '../../model/com-member-vo';

/**
 * Company Popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-user-popup',
  templateUrl: './wijmo-user-popup.component.html',
  styleUrls: ['./wijmo-user-popup.component.css']
})
export class WijmoUserPopupComponent extends WijmoCmmBasePopup implements OnInit {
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
    this.popupRef = this.modalService.show(ComUserPopupComponent, {class: 'modal-lg'});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.checkClosePopup(this.popupRef!)){
        if (this.popupRef?.content.confirm) {
          const outputParam: any = this.popupRef.content.outputParam;
          this.cell.item[this.cell.col.binding] = outputParam.userId; // cell value setting
          cmp.value = outputParam.userId;
          cmp.valueNm = outputParam.userNm;
          console.log(this.cell.col);
        }
        subscription.unsubscribe();
        this.cellEditEnded();
      }
    });
  }

  public event_changewijmoPopup(cmp: CmmModalSelectComponent) {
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

    const minLen = 1; // 유효값 14자리 이상
    if(cmp.value.length > minLen) {
      // const comMemberVo: ComMemberVo = new ComMemberVo();
      // comMemberVo.userId = cmp.value;
      // this.comPopupService.selectComUserList(comMemberVo).subscribe(res => {
      //   if (ObjectUtil.isNotEmpty(res.userNm)) {
      //     cmp.valueNm = res.userNm;
      //   } else {
      //     cmp.valueNm = this.localeService.translate('L_NOT_FIND');
      //   }
      // });
    } else {
      cmp.valueNm = '';
    }
  }

}
