import { Component, OnInit, Input } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';

import { ItemInf } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { CmmDetailCodeVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { WijmoCmmBasePopup } from 'cmm-lib';
import { CmmModalSelectComponent } from 'cmm-lib';

import { ComPopupService } from '../../services/com-popup.service';
import { CodeDetlPopupComponent } from '../../popup/code-detl-popup/code-detl-popup.component';
import { CodeDetlLoadPopupComponent } from '../../popup/code-detl-load-popup/code-detl-load-popup.component';

/**
 * Common Code Popup
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-code-detl-popup',
  templateUrl: './wijmo-code-detl-popup.component.html',
  styleUrls: ['./wijmo-code-detl-popup.component.css']
})
export class WijmoCodeDetlPopupComponent extends WijmoCmmBasePopup implements OnInit {

  @Input() public comnCd: string = '';
  @Input() public minLen: number = 1;
  @Input() public inputSize = 80;
  
  private popup:any;
  private initParam:any;

  public codeList: Array<ItemInf> = [];

  constructor(
    private localeService: CmmLocaleService,
    private cmmCodeService: CmmCodeService,
    private comPopupService: ComPopupService, // 공통팝업 서비스
    private modalService: BsModalService // 모달 메세지
  ) { 
    super();
  }

  override ngOnInit() {
    super.ngOnInit();

    if(ArrayUtil.isEmpty(this.codeList)){
      this.codeList = this.cmmCodeService.codeList.get(this.comnCd);
    }
  }

  public click_wijmoPopup(cmp: CmmModalSelectComponent){
    if(ArrayUtil.isNotEmpty(this.codeList)){ // 코드목록 기준
      this.initParam = {
        inputParam: this.codeList,
        title: this.cmmCodeService.getCodeNm(this.comnCd)
      };
      this.popup = CodeDetlLoadPopupComponent;
    }else{ // 코드명 기준
      this.initParam = {
        inputParam: this.comnCd
      };
      this.popup = CodeDetlPopupComponent;
    }

    this.popupRef = this.modalService.show(this.popup, {initialState: this.initParam});
    const subscription = this.modalService.onHidden.subscribe((reason: string) => {
      if(this.checkClosePopup(this.popupRef!)){
        if(this.popupRef?.content.confirm){
          const outputParam: any = this.popupRef.content.outputParam;
          this.cell.item[this.cell.col.binding] = outputParam.cdVdval; // cell value 세팅
          cmp.value = outputParam.cdVdval; // 코드 세팅
          cmp.valueNm = outputParam.cdVdvalNm; // 코드명 세팅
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

    // 빈값일 경우 리턴
    if(StringUtil.isBlank(cmp.value)) {
      cmp.valueNm = '';
      return;
    }

    if(cmp.value.length >= this.minLen) {
      if(ArrayUtil.isNotEmpty(this.codeList)){ // 코드목록 기준
        const code = ArrayUtil.findBy(this.codeList, 'item', cmp.value);
        if(ObjectUtil.hasValue(code)){
          cmp.valueNm = code!.itemNm;
        }else{
          cmp.valueNm = this.localeService.translate('L_NOT_FIND');
        }
      }else{ // 코드명 기준
        const comDetailCodeVo:CmmDetailCodeVo = new CmmDetailCodeVo();
        comDetailCodeVo.comnCd = this.comnCd;
        comDetailCodeVo.cdVdval = cmp.value;
        this.comPopupService.selectCdVdvalNm(comDetailCodeVo).subscribe(res => {
          if(res.cdVdvalNm !== null && res.cdVdvalNm !== undefined){
            cmp.valueNm = res.cdVdvalNm;
          }else{
            cmp.valueNm = this.localeService.translate('L_NOT_FIND');
          }
        });
      }
    } else {
      cmp.valueNm = '';
    }
  }

}

