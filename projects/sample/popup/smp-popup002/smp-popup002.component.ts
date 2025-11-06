import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { ComOpenAiService } from 'com-lib';

@Component({
  selector: 'smp-popup002',
  templateUrl: './smp-popup002.component.html',
  styleUrls: ['./smp-popup002.component.css']
})
export class SmpPopup002Component extends CmmBase implements OnInit, AfterViewInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  public formUtil: FormUtil;
  
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comOpenAi: ComOpenAiService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'Modal Message Popup';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];    
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    
  }

  /**
   * 메세지팝업 유형
   */
  public openModalType(modalStatus: string) {
    let title = 'TITLE';
    let message = 'MESSAGE';
    if(modalStatus === 'primary'){
      title = 'T_NTC';
      message = '법 개정이나 기타 상황의 변화에 따라 사용자에게 안내의 필요성이 있는 경우 사용됩니다.';
    }else if(modalStatus === 'info'){
      title = 'T_INFO';
      message = '프로그램 진행의 처리여부 및 결과를 안내합니다.<br>';
      message += 'ex) 조회결과가 없습니다.<br>';
      message += 'ex) 등록하시겠습니까?<br>';
      message += 'ex) 삭제가 완료되었습니다.<br>';
    }else if(modalStatus === 'success'){
      title = 'NOT USE';
      message = '사용하지 않습니다. 차후 특정 용도 필요시 공지하겠습니다.';
    }else if(modalStatus === 'warning'){
      title = 'T_CFRM_RSLT';
      message = 'validation 처리결과를 알려줍니다.<br>';
      message += '기타 프로그램이 더이상 진행될 수 없는 경우에 사용됩니다.';
    }else if(modalStatus === 'danger'){
      title = 'T_ERR';
      message = '시스템 처리중 오류가 발생하는 경우 처리됩니다.';
    }else{
      modalStatus = 'info';
      title = 'DEFAULT';
      message = '기본색상은 INFO입니다.';
    }
    this.formUtil.modalMessage(modalStatus, message, title);
  }

  /**
   * Draggable Popup Open
   */
  public click_dragPopup(){
    const prompt = `what is the value range for fujifilm instax square sq10?`;
    this.comOpenAi.requestText(prompt).then(res => {
      if(StringUtil.isNotBlank(res)){
        this.formUtil.dragMessage('success', res, 'ChatGPT');
      }else{
        this.formUtil.dragMessage('success', 'msg.00001', 'ChatGPT');
      }
    });
  }


}
