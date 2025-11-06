import { Component, OnInit, Input } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';

import { StringUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { WijmoCmmBasePopup } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';

import { ComHsCdVo } from '../../model/com-hscd-vo';
import { ComPopupService } from '../../services/com-popup.service';
import { ComDocColPopupComponent } from '../../popup/com-doc-col-popup/com-doc-col-popup.component';

@Component({
  selector: 'com-wijmo-doc-col-popup',
  templateUrl: './wijmo-doc-col-popup.component.html',
  styleUrls: ['./wijmo-doc-col-popup.component.css']
})
export class WijmoColColPopupComponent extends WijmoCmmBasePopup implements OnInit {
  /** input size */
  @Input() public inputSize = 100;
  @Input() grid: any; // bind 후처리가 필요한 그리드를 지정

  @Input() public docTmplCd = '';
  @Input() public sctnCd = '';
  @Input() public enlrColYn = '';
  
  public comHsCdVo: ComHsCdVo = new ComHsCdVo();

  constructor(
    private localeService: CmmLocaleService,
    private comPopupService: ComPopupService,
    private modalService: BsModalService
  ) {
    super();
  }

  override ngOnInit() {
    super.ngOnInit();
    this.codeOnly = true;
    this.popupOnly = true;

    // console.log('cell', this.cell);
    // console.log('binding', this.cell?.item[this.cell?.col.binding]);
  }

  public click_wijmoPopup(cmp: CmmModalSelectComponent){

    // console.log('click_wijmoPopup', this.cell, cmp.value);

    const initParam = {
      docTmplCd: this.docTmplCd,
      sctnCd: this.sctnCd,
      enlrColYn: this.enlrColYn
    };

    this.popupRef = this.modalService.show(ComDocColPopupComponent, {class: 'modal-lg', initialState: initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.checkClosePopup(this.popupRef!)){
        if(this.popupRef?.content.confirm){
          
          const outputParam: any = this.popupRef.content.outputParam;
          this.cell.item[this.cell.col.binding] = outputParam.colId; // cell value setting
          
          cmp.value = outputParam.colId;
          cmp.valueNm = outputParam.colNm;

          this.cell.item['trgtColNmView'] = outputParam.colNm;
          this.cell.item['subGrpCdNm'] = outputParam.subGrpCdNm;

          if(this.grid) { // 그리드가 지정된 경우
            this.grid.invalidate();
          }
        }
        subscription.unsubscribe();
        this.cellEditEnded();
      }
    });
  }

  public event_changewijmoPopup(cmp: CmmModalSelectComponent){

    // console.log('event_changewijmoPopup', this.cell, cmp.value);

    if(!this.chkInitValue(cmp)){
      return;
    }

    if(StringUtil.isBlank(cmp.value)) {
      return;
    }

    if(this.codeOnly){
      return;
    }

    if(StringUtil.isBlank(cmp.value)) { // 빈값일 경우 리턴
      cmp.valueNm = '';
      this.cell.item['trgtColNmView'] = '';
      this.cell.item['subGrpCdNm'] = '';
      return;
    } else {
      cmp.valueNm = '';
    }
  }

}
