import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CmmCodeService, CmmLocaleService, CmmPrintBase, DateUtil, FormUtil, LocaleConstants, ObjectUtil, PipeUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotRtmtReceVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo';
import { PotRtmtReceComService } from 'projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service';

@Component({
  selector: 'rt-clri-0107-017s01',
  templateUrl: './rt-clri-0107-017s01.component.html',
  styleUrls: ['./rt-clri-0107-017s01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtClri0107017s01Component extends CmmPrintBase implements OnInit {

  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public rentlAmt = "";
  public workLoad = "";
  public rangeDate = 0;
  public ymd = "";
  public endYmd = "";
  private formUtil: FormUtil;

  public coContractPrint: number[];
  public contractIf = false;

  constructor(
    private cmmCodeService: CmmCodeService,
    private potRtmtReceComService: PotRtmtReceComService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
  ) {
    super();
    this.formUtil = new FormUtil(toastr, localeService, modalService);
   }

  ngOnInit() {
    // this.detlVo = this.dataItem;
    setTimeout(() => {

      console.log(this.printParam.printParam);
      if (this.printParam.printParam.roadNoAddr.length > 35) {
        this.printParam.printParam.roadNoAddr = this.printParam.printParam.roadNoAddr.substring(0, 31) + '...';
      }
      this.rentlAmt = PipeUtil.number(this.printParam.printParam.rentlAmtTotal);
      this.workLoad = PipeUtil.number(this.printParam.printParam.workLoad);

      let format = "YYYY년 MM월 DD일";
      const date = new Date(this.printParam.printParam.rentBgnYmd);
      this.ymd = DateUtil.formatDate(date, format);
      this.selectDetail();
      this.outputEvent.emit('LOADED');
    });
  }

    private selectDetail(): void {
    this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화
      this.detlVo.rcptSeq = this.printParam.printParam.rcptSeq;
    this.potRtmtReceComService.selectRcecCom2(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        const container1 = document.querySelector('.img1');
        const img1 = new Image();
        img1.src = this.detlVo.userSign;
        img1.style.top = "-190px";
        img1.style.left = "-10px";
        img1.style.width = "80px";
        img1.style.position = "relative";
        // img.style.padding = "10px"
        img1.style.zIndex = "-100";
        container1.appendChild(img1);
      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtReceVo();
      }
    });
  }
}
