import { AfterViewInit, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CmmCodeService, CmmLocaleService, CmmPrintBase, DateUtil, FormUtil, ObjectUtil, PipeUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotPtmtMchnVo } from 'projects/amr-client/src/app/pot/ptmt/mchn/model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from 'projects/amr-client/src/app/pot/ptmt/mchn/service/pot-ptmt-mchn.service';
import { PotRtmtReceVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo';
import { PotRtmtReceComService } from 'projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service';

@Component({
  selector: 'app-rt-clre-0105-015s01',
  templateUrl: './rt-clri-0105-015s01.component.html',
  styleUrls: ['./rt-clri-0105-015s01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtClri0105015s01Component extends CmmPrintBase implements OnInit, AfterViewInit {

  public itemList: Array<any> = [];
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo2: PotPtmtMchnVo = new PotPtmtMchnVo();
  private formUtil: FormUtil;
  public ymd = "";
  public rentlAmt = "";
  public addPay = 0;
  public workArea = ""

  constructor(
    private cmmCodeService: CmmCodeService,
    private potRtmtReceComService: PotRtmtReceComService,
    private potPtmtMchnService: PotPtmtMchnService,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
  ) {
    super();
  }

  ngOnInit() {

  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      console.log(this.printParam);
      let roadNoAddr = this.printParam.printParam.roadNoAddr
      if (this.printParam.printParam.roadNoAddr.length > 30) {
        this.printParam.printParam.roadNoAddr = this.printParam.printParam.roadNoAddr.substring(0, 27) + '...';
      }

      this.rentlAmt = PipeUtil.number(this.printParam.printParam.rentlAmtTotal);
      this.printParam.printParam.dlvryDt = PipeUtil.timestamp(this.printParam.printParam.dlvryDt);
      console.log(this.printParam.printParam.roadNoAddr);
      let format = "YYYY년 MM월 DD일";
      this.ymd = DateUtil.formatDate(this.printParam.printParam.rentBgnYmd, format);
      this.selectDetail();
      // this.selectDetail2();
      this.outputEvent.emit('LOADED');
      let workAreaValue = 0;
      if(this.printParam.printParam.wkLoadUnitCd == 'RLU001'){
        workAreaValue = this.printParam.printParam.wkLoad * 0.0001;
      }else if(this.printParam.printParam.wkLoadUnitCd == 'RLU003'){
        workAreaValue = this.printParam.printParam.wkLoad
      }
      if( workAreaValue != 0){
      this.workArea = parseFloat(workAreaValue.toFixed(4)) + " ha";
      }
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
        img.style.top = "-45px";
        img.style.left = "-30px";
        img.style.width = "80px";
        img.style.position = "relative";
        // img.style.padding = "10px"
        img.style.zIndex = "-100";
        container.appendChild(img);

        const container3 = document.querySelector('.img3');
        const img3 = new Image();
        img3.src = this.detlVo.userSign;
        img3.style.top = "-40px";
        img3.style.left = "-430px";
        img3.style.width = "80px";
        img3.style.position = "relative";
        // img.style.padding = "10px"
        img3.style.zIndex = "-100";
        container3.appendChild(img3);

        // 임차인 서명
        const container5 = document.querySelector('.img5');
        const img5 = new Image();
        img5.src = this.detlVo.userSign;
        img5.style.top = "-135px";
        img5.style.left = "-80px";
        img5.style.width = "80px";
        img5.style.position = "relative";
        // img2.style.padding = "10px"
        img5.style.zIndex = "-100";
        container5.appendChild(img5);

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
