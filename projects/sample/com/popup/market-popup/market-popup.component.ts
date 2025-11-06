import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { CmmPagingComponent } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { FormUtil } from 'cmm-lib';
import { DateUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { SadCodeService } from '../../../services/sad-code.service';

@Component({
  selector: 'sample-market-popup',
  templateUrl: './market-popup.component.html',
  styleUrls: ['./market-popup.component.css']
})
export class MarketPopupComponent implements OnInit {

  /** Popup Title */
  public title = 'Market value';
  /** Popup Title - screen ID */
  public scrnId = '[market-popup]';

  /** Search Condition */
  public marketVo = <any>{};
  /** Form Util : Component 내부에서 호출되는 속성은 private 선언 */
  public formUtil: FormUtil;
  /** Grid List */
  // public gridList: wjcCore.CollectionView;
  /** inputParameter */
  public inputParam: any;
  /** outputParameter */
  public outputParam: any;

  constructor(
    public bsModalRef: BsModalRef,
    public toastr?: ToastrService, // Simple Message
    public localeService?: CmmLocaleService, // 다국어 처리
    public modalService?: BsModalService, // 모달 메세지
    public sadCodeService?: SadCodeService // 처리대상 서비스
  ) {
    this.formUtil = new FormUtil(this.toastr, this.localeService, this.modalService);
  }

  ngOnInit() {
    this.marketVo = {
      commodityCd: '1701991000 - Sucres raf. canne ou bet. non arom',
      marketValRate: 500,
      per: 'KG (Poids net)',
      mvBasis: 1011234,
      mvAmt: 505617000,
      supVal1: 100000,
      supVal1Desc: 'CONTENEUR 20 PIEDS',
      supVal2: 100000,
      supVal2Desc: 'CONTENEUR 40 PIEDS'
    };
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close($event){
    this.bsModalRef.hide();
  }

}
