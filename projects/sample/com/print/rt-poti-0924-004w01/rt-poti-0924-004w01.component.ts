import { AfterViewInit, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CmmCodeService, CmmLocaleService, CmmPrintBase, DateUtil, FormUtil, ObjectUtil, PipeUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotPtmtMchnVo } from 'projects/amr-client/src/app/pot/ptmt/mchn/model/pot-ptmt-mchn-vo';
import { PotPtmtMchnService } from 'projects/amr-client/src/app/pot/ptmt/mchn/service/pot-ptmt-mchn.service';
import { PotRtmtReceVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo';
import { PotRtmtReceComService } from 'projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service';

@Component({
  selector: 'rt-poti-0924-004w01',
  templateUrl: './rt-poti-0924-004w01.component.html',
  styleUrls: ['./rt-poti-0924-004w01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtPoti0924004w01Component extends CmmPrintBase implements OnInit, AfterViewInit {

  public itemList: Array<any> = [];
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public detlVo2: PotPtmtMchnVo = new PotPtmtMchnVo();
  private formUtil: FormUtil;
  public ymd = "";
  public rentlAmt = "";
  public addPay = 0;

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
    });
  }

  private selectDetail(): void {
    this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화
    this.detlVo.rcptSeq = this.printParam.printParam.rcptSeq;
    this.detlVo.brthYmd= this.printParam.printParam.brthYmd;
    this.detlVo.mchnGrpNm = this.printParam.printParam.mchnGrpNm;
    this.detlVo.dutyFreeFuel = this.printParam.printParam.dutyFreeFuel;
    this.potRtmtReceComService.selectRcecCom2(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        // 임대인 서명
        const container = document.querySelector('.img');
        const img = new Image();
        img.src = '/amr/angular/assets/img/img_seal.bmp';
        img.style.top = "-145px";
        img.style.left = "-100px";
        img.style.width = "80px";
        img.style.position = "relative";
        img.style.padding = "10px"
        img.style.zIndex = "-100";
        container.appendChild(img);

        // 임차인 서명
        const container2 = document.querySelector('.img2');
        const img2 = new Image();
        img2.src = this.detlVo.userSign;
        img2.style.top = "-70px";
        img2.style.left = "-100px";
        img2.style.width = "80px";
        img2.style.position = "relative";
        // img2.style.padding = "10px"
        img2.style.zIndex = "-100";
        container2.appendChild(img2);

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
