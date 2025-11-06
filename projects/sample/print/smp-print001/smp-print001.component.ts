import { Component, ElementRef, OnInit } from '@angular/core';
import { CmmBase, CmmLocaleService, CmmPrintService, CmmPrtmPblsVo, FormUtil, PageHeaderVo } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { CmmPrintBtnComponent } from 'cmm-lib';
import { RtClre0101001s01Component } from '../../com/print/rt-clre-0101-001s01/rt-clre-0101-001s01.component';
import { RtClri0103013s01Component } from '../../com/print/rt-clri-0103-013s01/rt-clri-0103-013s01.component';
import { RtPotg0201004s01Component } from '../../com/print/rt-potg-0201-004s01/rt-potg-0201-004s01.component';
import { RtPoti0401004q01Component } from '../../com/print/rt-poti-0401-004q01/rt-poti-0401-004q01.component';
import { RtHtml0101Component } from '../../com/print/rt-html0101/rt-html0101.component';

@Component({
  selector: 'smp-print001',
  templateUrl: './smp-print001.component.html',
  styleUrls: ['./smp-print001.component.css']
})
export class SmpPrint001Component extends CmmBase implements OnInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public loadPblsNo = '';
  public printParam: any;
  /** 팝업 레퍼런스(팝업창) */
  // public popupRef?: BsModalRef;

  public rtPoti0401004q01 = RtPoti0401004q01Component;
  public rtPotg0201004s01 = RtPotg0201004s01Component;
  public rtClri0103013s01Component = RtClri0103013s01Component;
  public rtClre0101001s01Component = RtClre0101001s01Component;
  public rtHtml0101Component = RtHtml0101Component;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmPrintService: CmmPrintService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    // 페이지 헤더 설정
    this.pageHeader.title = 'HTML Report';
    this.pageHeader.scrnId = this.scrnId;
  }

  /**
   * print and publishNo set
   */
   public event_published(pblsNo:string): void{
    console.log('published : ' + pblsNo);
    this.loadPblsNo = pblsNo;
    this.formUtil.toastrMessage('INFO', pblsNo, 'pblsNo');
  }

  public click_printPopup(printSad:CmmPrintBtnComponent){
    const cmmPrtmPblsVo: CmmPrtmPblsVo = new CmmPrtmPblsVo();
    this.cmmPrintService.selectPblsNo(cmmPrtmPblsVo).subscribe((resNo)=>{ // !==발행번호 채번==!
      const resultVo = resNo.resultVo as CmmPrtmPblsVo;
      printSad.pblsNo = resultVo.pblsNo;
      // $('#pblsNo').html(this.pblsNo); // !==인쇄물 헤더에 발행번호 insert==!

      this.printParam = {txtParam: 'CODE2', sadRefNo: 'SDLT12018IMA000001I', dateParam: '20180517', numParam: 12345, numParam2: 0.12};
      printSad.popup_printComponent(this.printParam);
    });
    
    
  }

}
