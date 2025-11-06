import { AfterViewInit, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CmmCodeService, CmmLocaleService, CmmPrintBase, DateUtil, FormUtil, ObjectUtil, PipeUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotPtmtMchnVo } from 'projects/amr-client/src/app/pot/ptmt/mchn/model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from 'projects/amr-client/src/app/pot/ptmt/mchn/service/pot-ptmt-mchn.service';
import { PotRtmtReceVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo';
import { PotRtmtReceComService } from 'projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service';

@Component({
  selector: 'app-rt-poti-0925-004a01',
  templateUrl: './rt-poti-0925-004a01.component.html',
  styleUrls: ['./rt-poti-0925-004a01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtPoti0925004a01Component extends CmmPrintBase implements OnInit, AfterViewInit {

  public itemList: Array<any> = [];
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo2: PotPtmtMchnVo = new PotPtmtMchnVo();
  private formUtil: FormUtil;
  public ymd = "";
  public endymd = "";
  public rentlAmt = "";
  public addPay = 0;
  public displayDlvryDt : any;
  public displayStorDt : any;
  public transportValue = "1";
  public dlvryTypeNm = "";

  constructor(
    private cmmCodeService: CmmCodeService,
    private potRtmtReceComService: PotRtmtReceComService,
    private potPtmtMchnService: PotPtmtMchnService,
    private commonModule: CommonModule,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
  ) {
    super();
  }

  ngOnInit() {

  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      console.log(this.printParam);
      let format = "YYYY년 MM월 DD일";
      let format2 = "YYYY년 MM월 DD일 HH:mm:ss";
      this.ymd = DateUtil.formatDate(this.printParam.printParam.rentBgnYmd, format);
      this.endymd = DateUtil.formatDate(this.printParam.printParam.rentEndYmd, format);
      if (this.printParam.printParam.roadNoAddr.length > 30) {
        this.printParam.printParam.roadNoAddr = this.printParam.printParam.roadNoAddr.substring(0, 27) + '...';
      }
      this.rentlAmt = PipeUtil.number(this.printParam.printParam.rentlAmtTotal);
      if(this.printParam.printParam.dlvryDt){
        this.printParam.printParam.dlvryDt = PipeUtil.timestamp(this.printParam.printParam.dlvryDt);
        this.printParam.printParam.dlvryDt = DateUtil.formatDate(this.printParam.printParam.dlvryDt, format2);
      }else{
        this.printParam.printParam.dlvryDt = this.ymd;
      }
      if(this.printParam.printParam.storDt){
        this.printParam.printParam.storDt = PipeUtil.timestamp(this.printParam.printParam.storDt);
        this.printParam.printParam.storDt = DateUtil.formatDate(this.printParam.printParam.storDt, format2);
      }else{
        this.printParam.printParam.storDt = this.endymd;
      }
      this.printParam.printParam.rentlAmtTotal = PipeUtil.number(this.printParam.printParam.rentlAmtTotal);
      if(this.printParam.printParam.dlvryType == 'DLI002'){
        this.dlvryTypeNm = "왕복(출 · 입고)";
      }else if(this.printParam.printParam.dlvryType == 'DLI003'){
        this.dlvryTypeNm = "편도(출고)";
      }else if(this.printParam.printParam.dlvryType == 'DLI004'){
        this.dlvryTypeNm = "편도(입고)";
      }
      this.selectDetail();
      // this.selectDetail2();
      this.outputEvent.emit('LOADED');
    });
  }

  private selectDetail(): void {
    this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화
    this.detlVo.rcptSeq = this.printParam.printParam.rcptSeq;
    this.potRtmtReceComService.selectRcecCom2(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;

        const container = document.querySelector('.img');
        const img = new Image();
        img.src = this.detlVo.userSign;
        img.style.top = "-220px";
        img.style.left = "-90px";
        img.style.width = "80px";
        img.style.position = "relative";
        // img.style.padding = "10px"
        img.style.zIndex = "-100";
        container.appendChild(img);

        // const container2 = document.querySelector('.img2');
        // const img2 = new Image();
        // img2.src = '/amr/angular/assets/img/img_seal.bmp';
        // img2.style.top = "-110px";
        // img2.style.left = "-30px";
        // img2.style.width = "60px";
        // img2.style.position = "relative";
        // // img2.style.padding = "10px"
        // img2.style.zIndex = "-100";
        // container2.appendChild(img2);

        // var imageUrl = this.detlVo.userSign;
        // document.getElementById("img").style.backgroundImage = "url('" + imageUrl + "')";


      } else {

      }
    });
  }

  private selectDetail2(): void {
    this.potPtmtMchnService.selectTrng(this.detlVo2).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        if (ObjectUtil.isNotEmpty(res.resultVo.disposalDt)) {
          res.resultVo.disposalDt = PipeUtil.timestamp(res.resultVo.disposalDt);
        }
        this.detlVo2 = res.resultVo;

      } else {

      }
    });
  }


}
