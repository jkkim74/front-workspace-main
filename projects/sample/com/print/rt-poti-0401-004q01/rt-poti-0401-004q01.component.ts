import { AfterViewInit, Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { CmmCodeService, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, CmmPrintBase, DateUtil, FileVo, FormUtil, LocaleConstants, ObjectUtil, PipeUtil, ValidUtil } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { PotMbmtMemberVo } from 'projects/amr-client/src/app/pot/rtmt/mbmt/model/pot-mbmt-member-vo';
import { PotMbmtMemberService } from 'projects/amr-client/src/app/pot/rtmt/mbmt/service/pot-mbmt-member.service';
import { PotRtmtReceVo } from 'projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo';
import { PotRtmtReceComService } from 'projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service';

@Component({
  selector: 'rt-poti-0401-004q01',
  templateUrl: './rt-poti-0401-004q01.component.html',
  styleUrls: ['./rt-poti-0401-004q01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtPoti0401004q01Component extends CmmPrintBase implements OnInit {

  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public rentlAmt = "";
  public workLoad = "";
  public rangeDate = 0;
  public addPay = 0;
  public ymd = "";
  public endYmd = "";
  public roadNoAddr_1 = "";
  public roadNoAddr_2 = "";
  public dlvryDt;
  public storDt;
  public isCnfrOfRtrn = false;

  public imgArr: Array<any> = [];
  public beImg: any;
  public imgSrc: any;
  public fileObj: any;

  public check_2 = false;
  public check_3 = false;
  public check_4 = false;
  public check_5 = false;

  public oil_1 = false;
  public oil_2 = false;
  public oil_3 = false;
  public oil_4 = false;
  public oil_5 = false;

  public oil_pram0 = false;
  public oil_pram1 = false;
  public oil_pram2 = false;
  public oil_pram3 = false;
  public oil_pram4 = false;

  public tran_1 = false;

  public contractIf1 = false;
  public contractIf2 = false;
  public checkIf = false;
  public conIf = false;
  public oilIf = false;
  public tranIf = false;
  public oilBatIf = false;
  public conBatIf = false;
  public oilMoreIf = false;

  public reduction = false;
  public reducter = ""
  public reduceRentlAmt = 0;

  public displayDlvryDt: any;
  public displayStorDt: any;

  public oil_top = { top: '30px' };

  public coContractPrint: number[];

  public mchnDtlNmMain = "";
  public mchnDtlNmSub_1 = "";
  public mchnDtlNmSubCount_1 = "";
  public mchnDtlNmSub_2 = "";
  public mchnDtlNmSubCount_2 = "";
  public rentlAmtTotal;
  private formUtil: FormUtil;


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

    this.coContractPrint = Array.from({ length: this.printParam.printParam[0]?.coContractPrint }, (_, i) => i + 1);

    this.checkIf = this.printParam.printParam[0]?.checkIf;
    this.conIf = this.printParam.printParam[0]?.conIf;
    this.oilIf = this.printParam.printParam[0]?.oilIf;
    this.tranIf = this.printParam.printParam[0]?.tranIf;
    this.oilBatIf = this.printParam.printParam[0]?.oilBatIf;
    this.conBatIf = this.printParam.printParam[0]?.conBatIf;
    if (this.coContractPrint.length >= 1) {
      this.contractIf1 = true;
    }
    if (this.coContractPrint.length >= 2) {
      this.contractIf2 = true;
    }

    setTimeout(() => {
      if (this.printParam.printParam[0].discCode.startsWith("ML") && this.printParam.printParam[0].discCode !== "ML0009") {
        const potMbmtMemberVo = new PotMbmtMemberVo();
        potMbmtMemberVo.ycgNo = this.printParam.printParam[0].ycgNo
        this.potMbmtMemberService.selectMember(potMbmtMemberVo).subscribe(res => {
          if (ObjectUtil.isNotEmpty(res.resultVo)) {
            this.selectFileInfo(res.resultVo.mbspProfAtchFileId, this.uploader);

          } else {
            this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
          }
        });
        this.reduction = true;
      }

      const dlvryDt = this.printParam.printParam[0].dlvryDt;
      this.displayDlvryDt = dlvryDt && !isNaN(new Date(dlvryDt).getTime())
        ? new Date(dlvryDt).toISOString().slice(0, 10) // 유효한 날짜 포맷
        : "&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;"; // 기본값

      const storDt = this.printParam.printParam[0].storDt;
      this.displayStorDt = storDt && !isNaN(new Date(storDt).getTime())
        ? new Date(storDt).toISOString().slice(0, 10) // 유효한 날짜 포맷
        : ""; // 기본값

      if (this.printParam.printParam[0].roadNoAddr.length > 35) {
        this.roadNoAddr_1 = this.printParam.printParam[0].roadNoAddr.substring(0, 31) + '...';
      } else {
        this.roadNoAddr_1 = this.printParam.printParam[0].roadNoAddr;
      }
      if (this.printParam.printParam[0].roadNoAddr.length > 30) {
        this.roadNoAddr_2 = this.printParam.printParam[0].roadNoAddr.substring(0, 27) + '...';
      } else {
        this.roadNoAddr_2 = this.printParam.printParam[0].roadNoAddr;
      }
      this.rentlAmtTotal = this.printParam.printParam[0].rentlAmtTotal;
      ;
      this.rentlAmt = PipeUtil.number(this.printParam.printParam[0].rentlAmt);
      this.workLoad = PipeUtil.number(this.printParam.printParam[0].workLoad);

      let format = "YYYY년 MM월 DD일";
      const nDate = new Date(Number(this.printParam.printParam[0].dlvryDt));
      console.log("nDate",nDate);
      const nDate2 = new Date(this.printParam.printParam[0].storDt);
      this.ymd = DateUtil.formatDate(this.printParam.printParam[0].rentBgnYmd, format);
      this.printParam.printParam[0].rentlTime = this.printParam.printParam[0]?.rentlPerd * 8;
      this.endYmd = DateUtil.formatDate(this.printParam.printParam[0].rentEndYmd, format);
      this.dlvryDt = this.formatDateTime(nDate);
      if (this.printParam.printParam[0].storDt) {
        this.storDt = this.formatDateTime(nDate2);
      } else {
        this.storDt = `${this.printParam.printParam[0].rentEndYmd} 오후 6:00:00`;
      }
      // this.printParam.printParam.rentlOffCd = this.cmmCodeService.getCode('POT_0070', this.printParam.printParam.rentlOffCd);
      // this.printParam.printParam.usgTpCd = this.cmmCodeService.getCode('COM_0103', this.printParam.printParam.rentlOffCd);
      // this.printParam.printParam.rentWorkVolCd = this.cmmCodeService.getCode('POT_0079', this.printParam.printParam.rentlOffCd);

      if (this.printParam.printParam.length > 0) {
        this.mchnDtlNmMain = this.printParam.printParam[0].mchnDtlNm + " / " + this.printParam.printParam[0].formNm;
        this.printParam.printParam[0].rentlTime = this.printParam.printParam[0]?.rentlPerd * 8;
      }

      let rentlAmtTotal = this.printParam.printParam[0]?.rentlAmtTotal;

      this.printParam.printParam[0].mbrLvlCd = this.extractValueInParentheses(this.printParam.printParam[0].mbrLvlCd);

      this.rentlAmtTotal = PipeUtil.number(rentlAmtTotal);

      this.selectDetail();
      this.outputEvent.emit('LOADED');
    });
  }

  private selectDetail(): void {
    this.detlVo = new PotRtmtReceVo(); // 입력폼 초기화
    this.detlVo.rcptSeq = this.printParam.printParam[0].rcptSeq;
    this.potRtmtReceComService.selectRcecCom2(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        console.log(this.detlVo.userSign);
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

        if (this.coContractPrint.length >= 2) {
          const container0 = document.querySelector('.img1');
          const img1 = new Image();
          img1.src = '/amr/angular/assets/img/logo_amr2.png';
          img1.style.verticalAlign = "middle";
          img1.style.margin = "10px";
          img1.style.width = "90%";
          img1.style.height = "auto";
          // img0.style.top = "-30px";
          // img0.style.left = "-20px";
          // img0.style.width = "80px";
          // img0.style.position = "relative";
          // img.style.padding = "10px"
          // img0.style.zIndex = "-100";
          container0.appendChild(img1);


          const container2_1 = document.querySelector('.contract_img2_1');
          const contract_img2_1 = new Image();
          contract_img2_1.src = this.detlVo.userSign;
          contract_img2_1.style.top = "-30px";
          contract_img2_1.style.left = "-20px";
          contract_img2_1.style.width = "80px";
          contract_img2_1.style.position = "relative";
          // img.style.padding = "10px"
          contract_img2_1.style.zIndex = "-100";
          container2_1.appendChild(contract_img2_1);

          // 임차인 서명
          const container2_2 = document.querySelector('.contract_img2_2');
          const contract_img2_2 = new Image();
          contract_img2_2.src = '/amr/angular/assets/img/img_seal.bmp';
          contract_img2_2.style.top = "-110px";
          contract_img2_2.style.left = "-6px";
          contract_img2_2.style.width = "100px";
          contract_img2_2.style.position = "relative";
          // img2.style.padding = "10px"
          contract_img2_2.style.zIndex = "-100";
          container2_2.appendChild(contract_img2_2);
        }


        // 임차인 서명
        const container4_2 = document.querySelector('.check_img1_2');
        const check_img1_2 = new Image();
        check_img1_2.src = this.detlVo.userSign;
        check_img1_2.style.top = "-185px";
        check_img1_2.style.left = "-130px";
        check_img1_2.style.width = "120px";
        check_img1_2.style.position = "relative";
        // img4.style.padding = "10px"
        check_img1_2.style.zIndex = "-100";
        container4_2.appendChild(check_img1_2);

        if (this.conIf && this.conBatIf) {        // 임대인 서명
          const con_img = document.querySelector('.con_img');
          const con_img1_1 = new Image();
          con_img1_1.src = '/amr/angular/assets/img/img_seal.bmp';
          con_img1_1.style.top = "-145px";
          con_img1_1.style.left = "-100px";
          con_img1_1.style.width = "80px";
          con_img1_1.style.position = "relative";
          con_img1_1.style.padding = "10px"
          con_img1_1.style.zIndex = "-100";
          con_img.appendChild(con_img1_1);

          // 임차인 서명
          const con_img2 = document.querySelector('.con_img2');
          const con_img2_2 = new Image();
          con_img2_2.src = this.detlVo.userSign;
          con_img2_2.style.top = "-70px";
          con_img2_2.style.left = "-100px";
          con_img2_2.style.width = "80px";
          con_img2_2.style.position = "relative";
          // img2.style.padding = "10px"
          con_img2_2.style.zIndex = "-100";
          con_img2.appendChild(con_img2_2);
        }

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