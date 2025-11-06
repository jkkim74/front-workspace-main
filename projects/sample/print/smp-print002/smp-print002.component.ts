import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { CmmBase } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';

import { CmmPrtmPblsVo } from 'cmm-lib';
import { CmmPrintService } from 'cmm-lib';
// import { CmmLoginService } from '../../../cmm/services/cmm-login.service';
import { CmmPdfPopupComponent } from 'cmm-lib';
import { RtPdf0101Component } from '../../com/print/rt-pdf0101/rt-pdf0101.component';
import { RtPdf0102Component } from '../../com/print/rt-pdf0102/rt-pdf0102.component';

@Component({
  selector: 'smp-print002',
  templateUrl: './smp-print002.component.html',
  styleUrls: ['./smp-print002.component.css']
})
export class SmpPrint002Component extends CmmBase implements OnInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  private formUtil: FormUtil;
  
  public popupRef?: BsModalRef;

  public pdfFileId = '';
  public pblsNo = '';

  @ViewChild('pdfReport1') private pdfReport1!: RtPdf0101Component;
  @ViewChild('pdfReport2') private pdfReport2!: RtPdf0102Component;

  /**
   * 서비스는 생성자에서 선언한다.(singletone)
   */
  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    // public cmmLoginService: CmmLoginService,
    public cmmPrintService: CmmPrintService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    // 페이지 헤더 설정
    this.pageHeader.title = 'PDF Report';
    this.pageHeader.scrnId = this.scrnId;
  }

  public exportPDF_Print(){
    // 미발행 인쇄의 경우
    const printParamVo: any = {};
    this.pdfReport1.reportTitle = 'B_T1_OTPT';
    this.pdfReport1.printPDF(printParamVo);
  }

  public exportPDF_Publish(){
    /*if(! this.cmmLoginService.isLogin){
      this.formUtil.modalMessage('warning', '발행번호를 발급하기 위해서는 로그인이 필요합니다.', 'T_WARN');
      return;
    }*/
    // 발행번호를 발급하고자 하는 경우
    const cmmPrtmPblsVo: CmmPrtmPblsVo = new CmmPrtmPblsVo();
    this.cmmPrintService.selectPblsNo(cmmPrtmPblsVo).subscribe((resNo)=>{ // !==발행번호 채번==!
      const resultVo = resNo.resultVo as CmmPrtmPblsVo;
      this.pblsNo = resultVo.pblsNo;
      this.pdfReport2.pblsNo = this.pblsNo;
      this.pdfReport2.reportTitle = 'B_T1_OTPT';
      this.pdfReport2.printPDF();
      this.pdfReport2.outputEvent.subscribe((pdfFileId)=>{ // PDF 저장 후처리: PDF는 발행번호가 있는 경우에만 저장됨
        this.pdfFileId = pdfFileId;
        // PDF발행 후처리
      });
    });
  }

  public viewPDF_Report(){
    if(StringUtil.isBlank(this.pblsNo)){
      this.formUtil.modalMessage('warning', '발행번호가 없습니다.', 'T_WARN');
      return;
    }
    // this.pdfFileId = 'PDF20210000000011E';
    if(StringUtil.isNotBlank(this.pdfFileId)){
      const initParam = {
        title: 'B_T1_OTPT',
        // pdfFileId: this.pdfFileId
        pblsNo: this.pblsNo
      };
      this.popupRef = this.modalService.show(
        CmmPdfPopupComponent,
        {class: 'modal-pdf', initialState: initParam}
      );
      const subscription = this.modalService.onHidden.subscribe((reason: string) => {
        subscription.unsubscribe();
      });
    }
  }
}
