import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { CmmCodeService, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmPrintBase, DateUtil, FileVo, FormUtil, LocaleConstants, ObjectUtil, PipeUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotMbmtMemberVo } from 'projects/amr-client/src/app/pot/rtmt/mbmt/model/pot-mbmt-member-vo';
import { PotMbmtMemberService } from 'projects/amr-client/src/app/pot/rtmt/mbmt/service/pot-mbmt-member.service';
import { PotRtmtReceVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo';
import { PotRtmtReceComService } from 'projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service';

@Component({
  selector: 'rt-clri-0103-013s01',
  templateUrl: './rt-clri-0103-013s01.component.html',
  styleUrls: ['./rt-clri-0103-013s01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtClri0103013s01Component extends CmmPrintBase implements OnInit {

  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public rentlAmt = "";
  public workLoad = "";
  public rangeDate = 0;
  public ymd = "";
  public dlvryDt = "";
  public storDt = "";
  private formUtil: FormUtil;
  public reduction = false;
  public reducter = ""
  public reduceRentlAmt = 0;
  public isCnfrOfRtrn = false;

  public coContractPrint: number[];
  public contractIf = false;

  public imgArr: Array<any> = [];
  public beImg: any;
  public imgSrc: any;
  public fileObj: any;

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private cmmCodeService: CmmCodeService,
    private potRtmtReceComService: PotRtmtReceComService,
    private potMbmtMemberService: PotMbmtMemberService,
    private cmmFileService: CmmFileService,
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

      this.coContractPrint = Array.from({ length: Number(this.cmmCodeService.getParam("P_PRINT_CONTRACT")) }, (_, i) => i + 1);

      if (this.printParam.printParam.discCode.startsWith("ML") && this.printParam.printParam.discCode !== "ML0009") {
        const potMbmtMemberVo = new PotMbmtMemberVo();
        potMbmtMemberVo.ycgNo = this.printParam.printParam.ycgNo
        this.potMbmtMemberService.selectMember(potMbmtMemberVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.selectFileInfo(res.resultVo.mbspProfAtchFileId, this.uploader);

          } else {
            this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
          }
        });
        this.reduction = true;
        this.reduceRentlAmt = this.printParam.printParam.basicRentlAmt - this.printParam.printParam.rentlAmt;
        this.printParam.printParam.mbrLvlCd = this.extractValueInParentheses(this.printParam.printParam.mbrLvlCd);
      }
      if (this.printParam.printParam.roadNoAddr.length > 35) {
        this.printParam.printParam.roadNoAddr = this.printParam.printParam.roadNoAddr.substring(0, 31) + '...';
      }
      this.rentlAmt = PipeUtil.number(this.printParam.printParam.rentlAmtTotal);
      this.workLoad = PipeUtil.number(this.printParam.printParam.workLoad);

      let format = "YYYY년 MM월 DD일";

      const nDate = new Date(this.printParam.printParam.dlvryDt);
      const nDate2 = new Date(this.printParam.printParam.storDt);
      this.ymd = DateUtil.formatDate(this.printParam.printParam.rentBgnYmd, format);
      this.dlvryDt = this.formatDateTime(nDate);
      if (this.printParam.printParam.storDt) {
        this.storDt = this.formatDateTime(nDate2);
      } else {
        this.storDt = `${this.printParam.printParam.rentEndYmd} 오후 6:00:00`;
      }
      // this.printParam.printParam.rentlOffCd = this.cmmCodeService.getCode('POT_0070', this.printParam.printParam.rentlOffCd);
      // this.printParam.printParam.usgTpCd = this.cmmCodeService.getCode('COM_0103', this.printParam.printParam.rentlOffCd);
      // this.printParam.printParam.rentWorkVolCd = this.cmmCodeService.getCode('POT_0079', this.printParam.printParam.rentlOffCd);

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
        const container0 = document.querySelector('.img0');
        const img0 = new Image();
        img0.src = '/amr/angular/assets/img/logo_amr2.png';
        img0.style.verticalAlign = "middle";
        img0.style.margin = "10px";
        img0.style.width = "90%";
        img0.style.height = "auto";
        // img0.style.top = "-30px";
        // img0.style.left = "-20px";
        // img0.style.width = "80px";
        // img0.style.position = "relative";
        // img.style.padding = "10px";
        // img0.style.zIndex = "-100";
        container0.appendChild(img0);

        const container1_1 = document.querySelector('.contract_img1_1');
        const contract_img1_1 = new Image();
        contract_img1_1.src = this.detlVo.userSign;
        contract_img1_1.style.top = "-30px";
        contract_img1_1.style.left = "-20px";
        contract_img1_1.style.width = "80px";
        contract_img1_1.style.position = "relative";
        // img.style.padding = "10px"
        contract_img1_1.style.zIndex = "-100";
        container1_1.appendChild(contract_img1_1);

        const container1_2 = document.querySelector('.contract_img1_2');
        const contract_img1_2 = new Image();
        contract_img1_2.src = '/amr/angular/assets/img/img_seal.bmp';
        contract_img1_2.style.top = "-110px";
        contract_img1_2.style.left = "-6px";
        contract_img1_2.style.width = "100px";
        contract_img1_2.style.position = "relative";
        // img2.style.padding = "10px"
        contract_img1_2.style.zIndex = "-100";
        container1_2.appendChild(contract_img1_2);
        // var imageUrl = this.detlVo.userSign;
        // document.getElementById("img").style.backgroundImage = "url('" + imageUrl + "')";


      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotRtmtReceVo();
      }
    });
  }

  extractValueInParentheses(input: string): string | null {
    const match = input.match(/\(([^)]+)\)/); // Regular expression to find text within parentheses
    return match ? match[1] : null; // Return the matched value or null if no match found
  }

  formatDateTime(dateInput: Date): string {
    const year = dateInput.getFullYear();
    const month = String(dateInput.getMonth() + 1).padStart(2, '0'); // 월은 0부터 시작하므로 +1
    const day = String(dateInput.getDate()).padStart(2, '0');
    const hours = dateInput.getHours();
    const minutes = String(dateInput.getMinutes()).padStart(2, '0');
    const seconds = String(dateInput.getSeconds()).padStart(2, '0');

    // 오전/오후 결정
    const period = hours < 12 ? '오전' : '오후';
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12; // 12시간제 변환

    return `${year}-${month}-${day} ${period} ${formattedHours}:${minutes}:${seconds}`;
  }

  //이미지관련
  private selectFileInfo(atchFileId: string, uploader: CmmFileBaseComponent): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        uploader.setDownloader(fileList);
        this.imageLoad();
      });
    } else {
      uploader.setDownloader(fileList);
    }
  }


  public imageLoad() {
    try {
      this.fileObj = this.uploader.downloader[0];
      if (this.fileObj.atchFileId) { // 첨부파일 조회의 경우
        this.fileLoad(this.fileObj.atchFileId, this.fileObj.atchFileSrno);
      } else { // 임시파일 조회의 경우
        this.imgSrc = `/cmm/tempImgView.do?tempAtchFileId=${this.fileObj.tempAtchFileId}`;
        this.imgArr.push(LocaleConstants.contextRoot + this.imgSrc);
        this.isCnfrOfRtrn = true;
      }
    } catch (error) {
      this.isCnfrOfRtrn = false;
    }
  }

  public fileLoad(atchFileId: string, atchFileSrno: string) {
    this.cmmFileService.imgView(atchFileId, atchFileSrno).subscribe((resp: any) => {
      const file: File = resp;
      const mimeType = file.type;
      console.log('mimeType' + mimeType);
      if (mimeType.match(/image\/*/) == null) {
        console.log('Only images are supported.');
        return;
      }
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        this.imgSrc = reader.result;
        this.imgArr.push(this.imgSrc);
        this.beImg = {
          atchFileId: this.fileObj.atchFileId,
          atchFileSrno: this.fileObj.atchFileSrno,
          tempAtchFileId: this.fileObj.tempAtchFileId,
          flag: "D",
          fileDescCn: ""
        }
        // this.imgLoaded = true;
      }
      this.isCnfrOfRtrn = true;
    });
  }
}
