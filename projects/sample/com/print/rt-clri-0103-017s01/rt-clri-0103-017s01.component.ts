import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CmmCodeService, CmmLocaleService, CmmPrintBase, DateUtil, FormUtil, LocaleConstants, ObjectUtil, PipeUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotRtmtWorkVo } from 'projects/amr-client/src/app/pot/rtmt/work/model/pot-rtmt-work-vo'; 
import { PotRtmtReceComService } from 'projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service';
import { PotRtmtReceVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo';

@Component({
  selector: 'rt-clri-0103-017s01',
  templateUrl: './rt-clri-0103-017s01.component.html',
  styleUrls: ['./rt-clri-0103-017s01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtClri0103017s01Component extends CmmPrintBase implements OnInit {

  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public rentlAmt = "";
  public workLoad = "";
  public rangeDate = 0;
  public ymd = "";
  private formUtil: FormUtil;

  public coContractPrint: number[];
  public contractIf = false;
  public loginchk = false;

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
    console.log("this.printParam.printParam",this.printParam.printParam);
    if(this.printParam.printParam.login == 'OFF001'){
      this.loginchk = true;
    }else {
      this.loginchk = false;
    }  
    // this.detlVo = this.dataItem;
    setTimeout(() => {

      this.coContractPrint = Array.from({ length: Number(this.cmmCodeService.getParam("P_PRINT_CONTRACT")) }, (_, i) => i + 1);

      if(this.coContractPrint.length >= 2){
        this.contractIf = true;
      }


      if (this.printParam.printParam.roadNoAddr.length > 35) {
        this.printParam.printParam.roadNoAddr = this.printParam.printParam.roadNoAddr.substring(0, 31) + '...';
      }
      console.log(this.printParam.printParam.roadNoAddr);
      this.rentlAmt = PipeUtil.number(this.printParam.printParam.rentlAmtTotal);
      this.workLoad = PipeUtil.number(this.printParam.printParam.workLoad);

      let format = "YYYY년 MM월 DD일";
      this.ymd = DateUtil.formatDate(this.printParam.printParam.rentBgnYmd, format);

      // this.printParam.printParam.rentlOffCd = this.cmmCodeService.getCode('POT_0070', this.printParam.printParam.rentlOffCd);
      // this.printParam.printParam.usgTpCd = this.cmmCodeService.getCode('COM_0103', this.printParam.printParam.rentlOffCd);
      // this.printParam.printParam.rentWorkVolCd = this.cmmCodeService.getCode('POT_0079', this.printParam.printParam.rentlOffCd);
      this.selectDetail();
      this.outputEvent.emit('LOADED');
      console.log(this.printParam.printParam.login);
    });
  }

    private selectDetail(): void {
    this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화
      this.detlVo.rcptSeq = this.printParam.printParam.rcptSeq;
    this.potRtmtReceComService.selectRcecCom2(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;

        const container1_1 = document.querySelector('.contract_img1_1');
        const contract_img1_1 = new Image();
        contract_img1_1.src = this.detlVo.userSign;
        contract_img1_1.style.top = "-70px";
        contract_img1_1.style.left = "200px";
        contract_img1_1.style.width = "120px";
        contract_img1_1.style.position = "relative";
        // img.style.padding = "10px"
        contract_img1_1.style.zIndex = "-100";
        container1_1.appendChild(contract_img1_1);


        const container0 = document.querySelector('.img0');
        const img0 = new Image();
        img0.src = '/amr/angular/assets/img/logo_amr.png';
        img0.style.verticalAlign = "middle";
        img0.style.margin = "10px";
        img0.style.height = "50px";
        // img0.style.top = "-30px";
        // img0.style.left = "-20px";
        // img0.style.width = "80px";
        // img0.style.position = "relative";
        // img.style.padding = "10px";
        // img0.style.zIndex = "-100";
        container0.appendChild(img0);


        const container1 = document.querySelector('.img1');
        const img1 = new Image();
        img1.src = '/amr/angular/assets/img/logo_amr.png';
        img1.style.verticalAlign = "middle";
        img1.style.margin = "10px";
        img1.style.height = "50px";
        // img0.style.top = "-30px";
        // img0.style.left = "-20px";
        // img0.style.width = "80px";
        // img0.style.position = "relative";
        // img.style.padding = "10px";
        // img0.style.zIndex = "-100";
        container1.appendChild(img1);

        const container2_1 = document.querySelector('.contract_img2_1');
        const contract_img2_1 = new Image();
        contract_img2_1.src = this.detlVo.userSign;
        contract_img2_1.style.top = "70px";
        contract_img2_1.style.width = "120px";
        contract_img2_1.style.position = "relative";
        // img.style.padding = "10px"
        contract_img2_1.style.zIndex = "-100";
        container2_1.appendChild(contract_img2_1);

        const container2_2 = document.querySelector('.contract_img2_2');
        const contract_img2_2 = new Image();
        contract_img2_2.src = '/amr/angular/assets/img/img_seal.bmp';
        contract_img2_2.style.top = "10px";
        contract_img2_2.style.left = "-20px";
        contract_img2_2.style.width = "60px";
        contract_img2_2.style.position = "relative";
        // img2.style.padding = "10px"
        contract_img2_2.style.zIndex = "-100";
        container2_2.appendChild(contract_img2_2);

        const container2_3 = document.querySelector('.contract_img2_3');
        const contract_img2_3 = new Image();
        contract_img2_3.src = this.detlVo.userSign;
        contract_img2_3.style.top = "-90px";
        contract_img2_3.style.width = "120px";
        contract_img2_3.style.position = "relative";
        // img.style.padding = "10px"
        contract_img2_3.style.zIndex = "-100";
        container2_3.appendChild(contract_img2_3);

        const container3_1 = document.querySelector('.contract_img3_1');
        const contract_img3_1 = new Image();
        contract_img3_1.src = this.detlVo.userSign;
        contract_img3_1.style.top = "70px";
        contract_img3_1.style.width = "120px";
        contract_img3_1.style.position = "relative";
        // img.style.padding = "10px"
        contract_img3_1.style.zIndex = "-100";
        container3_1.appendChild(contract_img3_1);

        const container3_2 = document.querySelector('.contract_img3_2');
        const contract_img3_2 = new Image();
        contract_img3_2.src = '/amr/angular/assets/img/img_seal.bmp';
        contract_img3_2.style.top = "10px";
        contract_img3_2.style.left = "-20px";
        contract_img3_2.style.width = "60px";
        contract_img3_2.style.position = "relative";
        // img2.style.padding = "10px"
        contract_img3_2.style.zIndex = "-100";
        container3_2.appendChild(contract_img3_2);

        const container3_3 = document.querySelector('.contract_img3_3');
        const contract_img3_3 = new Image();
        contract_img3_3.src = this.detlVo.userSign;
        contract_img3_3.style.top = "-90px";
        contract_img3_3.style.width = "120px";
        contract_img3_3.style.position = "relative";
        // img.style.padding = "10px"
        contract_img3_3.style.zIndex = "-100";
        container3_3.appendChild(contract_img3_3);

        const container2 = document.querySelector('.img2');
        const img2 = new Image();
        img2.src = '/amr/angular/assets/img/logo_amr.png';
        img2.style.verticalAlign = "middle";
        img2.style.margin = "10px";
        img2.style.height = "50px";
        container2.appendChild(img2);

        const container4_1 = document.querySelector('.contract_img4_1');
        const contract_img4_1 = new Image();
        contract_img4_1.src = this.detlVo.userSign;
        contract_img4_1.style.top = "-120px";
        contract_img4_1.style.width = "120px";
        contract_img4_1.style.position = "relative";
        // img.style.padding = "10px"
        contract_img4_1.style.zIndex = "-100";
        container4_1.appendChild(contract_img4_1);

        const container4_2 = document.querySelector('.contract_img4_2');
        const contract_img4_2 = new Image();
        contract_img4_2.src = '/amr/angular/assets/img/img_seal.bmp';
        contract_img4_2.style.top = "-170px";
        contract_img4_2.style.left = "-20px";
        contract_img4_2.style.width = "60px";
        contract_img4_2.style.position = "relative";
        // img2.style.padding = "10px"
        contract_img4_2.style.zIndex = "-100";
        container4_2.appendChild(contract_img4_2);



      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtReceVo();
      }
    });
  }
}
