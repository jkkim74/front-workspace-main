import {
  AfterViewInit,
  Component,
  Injectable,
  OnInit,
  ViewChild,
  ViewEncapsulation,
} from "@angular/core";
import { CommonModule, DecimalPipe } from "@angular/common";
import {
  ArrayUtil,
  CmmCodeService,
  CmmFileBaseComponent,
  CmmFileMultiUploadComponent,
  CmmFileService,
  CmmLocaleService,
  CmmPrintBase,
  DateUtil,
  FileVo,
  FormUtil,
  LocaleConstants,
  ObjectUtil,
  PipeUtil,
} from "cmm-lib";
import { BsModalService } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { PotPtmtMchnVo } from "projects/amr-client/src/app/pot/ptmt/mchn/model/pot-ptmt-mchn-vo";
import { PotPtmtMchnService } from "projects/amr-client/src/app/pot/ptmt/mchn/service/pot-ptmt-mchn.service";
import { PotRtmtReceVo } from "projects/amr-client/src/app/pot/rtmt/rece/model/pot-rtmt-rece-vo";
import { PotRtmtReceComService } from "projects/amr-client/src/app/pot/rtmt/rece/service/pot-rtmt-rececom.service";
import { PotPtmtRepaService } from "projects/amr-client/src/app/pot/ptmt/repa/ptmt-repa-mgr/service/pot-ptmt-repa.service";
import { PotPtmtRepaToursVo } from "projects/amr-client/src/app/pot/ptmt/repa/ptmt-repa-mgr-tours/model/pot-ptmt-repa-tours-vo";
import { PotPtmtRepaVo } from "projects/amr-client/src/app/pot/ptmt/repa/ptmt-repa-mgr/model/pot-ptmt-repa-vo";


import { ActivatedRouteSnapshot, RouterStateSnapshot } from "@angular/router";

@Component({
  selector: "app-rt-poti-0122-004a01",
  templateUrl: "./rt-poti-0122-004a01.component.html",
  styleUrls: ["./rt-poti-0122-004a01.component.css"],
  encapsulation: ViewEncapsulation.None,
  providers: [DecimalPipe],
})
export class RtPoti0122004a01Component
  extends CmmPrintBase
  implements OnInit, AfterViewInit
{
  public itemList: Array<any> = [];
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public detlVo2: PotPtmtMchnVo = new PotPtmtMchnVo();
  private formUtil: FormUtil;
  public ymd = "";
  public rentlAmt = "";
  public addPay = 0;
  public dlvryType = "DLI002";
  public displayDlvryDt: any;
  public displayStorDt: any;
  public repairinfo: any;
  public countinfo: any;
  public repaCount;
  public format: string;
  public activeCount: number = 0;
  public test: any;
  public usgTpCd;
  public reprId;
  public fileObj: any;
  public imgArr: Array<any> = [];
  public beImg: any;
  public imgSrc: any;
  public isCnfrOfRtrn = false;
  public visibleRepairInfo: Array<any> = []; 
  public endRepairInfo: Array<any> = []; 
  public seendRepairInfo: Array<any> = []; 
  public countyn = false;
  public gover: any;
  public prvper: any;
  public ctyper: any;
  public ectper: any;
  public purchsAmt : any;
  public sumAmt : any;

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;

  constructor(
    private cmmCodeService: CmmCodeService,
    private potRtmtReceComService: PotRtmtReceComService,
    private potPtmtMchnService: PotPtmtMchnService,
    private commonModule: CommonModule,
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private potPtmtRepaService: PotPtmtRepaService,
    private cmmFileService: CmmFileService,
  ) {
    super();
  }

  ngOnInit() {}

  ngAfterViewInit(): void {
    setTimeout(() => {
      const repaVo = new PotPtmtRepaVo();
      const mcVo = new PotPtmtMchnVo();
      mcVo.mchnId = this.printParam.printParam.mchnId;
      repaVo.mchnId = this.printParam.printParam.mchnId;
      console.log("test", this.usgTpCd);
      this.potPtmtRepaService.selectTrngList(repaVo).subscribe((res2) => {
        if (ArrayUtil.isNotEmpty(res2.resultList)) {
          this.repairinfo = res2.resultList;
          this.repairinfo.examTrm = res2.resultList.length;
          if(this.repairinfo.length < 13){
          this.countyn = false;
          this.visibleRepairInfo = this.repairinfo.slice(0,12);
            console.log("this.visibleRepairInfo",this.visibleRepairInfo);
          for(let i = 0; i < this.visibleRepairInfo.length; i++){
            this.visibleRepairInfo[i].sumAmt = PipeUtil.number(this.visibleRepairInfo[i].sumAmt);
            
          }
          }else if(this.repairinfo.length < 39){
            this.countyn = true;
          this.visibleRepairInfo = this.repairinfo.slice(0,12);
          this.endRepairInfo = this.repairinfo.slice(13,38);
          for (let i = 0; i < this.visibleRepairInfo.length; i++) {
            if (!isNaN(this.visibleRepairInfo[i]?.sumAmt)) {
              this.visibleRepairInfo[i].sumAmt = PipeUtil.number(this.visibleRepairInfo[i].sumAmt);
            }
          }
          
          // endRepairInfo의 sumAmt 처리 (12번부터 끝까지)
          for (let j = 0; j < this.endRepairInfo.length; j++) {
            if (!isNaN(this.endRepairInfo[j]?.sumAmt)) {
              this.endRepairInfo[j].sumAmt = PipeUtil.number(this.endRepairInfo[j].sumAmt);
              console.log("this.endRepairInfo[j].sumAmt", this.endRepairInfo[j].sumAmt); // 수정된 부분
            }
          }
          }else {
            this.countyn = true;
            this.visibleRepairInfo = this.repairinfo.slice(0,12);
            this.endRepairInfo = this.repairinfo.slice(13 , 39);
            this.seendRepairInfo = this.repairinfo.slice(40);

            for (let i = 0; i < this.visibleRepairInfo.length; i++) {
              if (!isNaN(this.visibleRepairInfo[i]?.sumAmt)) {
                this.visibleRepairInfo[i].sumAmt = PipeUtil.number(this.visibleRepairInfo[i].sumAmt);
              }
            }
            
            // endRepairInfo의 sumAmt 처리 (12번부터 끝까지)
            for (let j = 0; j < this.endRepairInfo.length; j++) {
              if (!isNaN(this.endRepairInfo[j]?.sumAmt)) {
                this.endRepairInfo[j].sumAmt = PipeUtil.number(this.endRepairInfo[j].sumAmt);
                console.log("this.endRepairInfo[j].sumAmt", this.endRepairInfo[j].sumAmt); // 수정된 부분
              }
            }

            for (let j = 0; j < this.seendRepairInfo.length; j++) {
              if (!isNaN(this.seendRepairInfo[j]?.sumAmt)) {
                this.seendRepairInfo[j].sumAmt = PipeUtil.number(this.seendRepairInfo[j].sumAmt);
                console.log("this.endRepairInfo[j].sumAmt", this.seendRepairInfo[j].sumAmt); // 수정된 부분
              }
            }


          }
          this.selectFileInfo(res2.resultList.mbspProfAtchFileId, this.uploader);
          console.log("this.repairinfo", this.repairinfo);

          this.printParam.printParam.examTrm = this.repairinfo.examTrm;
          this.printParam.printParam.defectNm = this.repairinfo.defectNm;
          this.printParam.printParam.etcPartsAmt = this.repairinfo.etcPartsAmt;
          repaVo.reprRcptId = this.repairinfo.reprRcptId
      
    }
      });
      this.potPtmtMchnService.selectTrng(mcVo).subscribe((res) => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          const element1 = res.resultVo;
          this.selectFileInfo(res.resultVo.picFilepath, this.uploader);
          console.log("element1", element1);
          this.printParam.printParam.usgTpCd = element1.usgTpCd;
          this.usgTpCd = this.cmmCodeService.getCode("COM_0102", this.printParam.printParam.usgTpCd);
          console.log("this.usgTpCd", this.usgTpCd);
          this.printParam.printParam.amdType = element1.amdType;
          this.printParam.printParam.drblTrm = element1.drblTrm;
          this.printParam.printParam.govSpptRate = element1.govSpptRate;
          this.printParam.printParam.prvSpptRate = element1.prvSpptRate;
          this.printParam.printParam.ctySpptRate = element1.ctySpptRate;
          this.printParam.printParam.etcRate = element1.etcRate;
          this.printParam.printParam.dlyRentlCnt = element1.dlyRentlCnt;
          this.printParam.printParam.purchsAmt = Number(element1.purchsAmt);
          this.printParam.printParam.maxRentlCnt = element1.maxRentlCnt;

          this.printParam.printParam.govper = this.printParam.printParam.purchsAmt * (this.printParam.printParam.govSpptRate / 100);
          this.printParam.printParam.prvper = this.printParam.printParam.purchsAmt * (this.printParam.printParam.prvSpptRate / 100);
          this.printParam.printParam.ctyper = this.printParam.printParam.purchsAmt * (this.printParam.printParam.ctySpptRate / 100);
          this.printParam.printParam.ectper = this.printParam.printParam.purchsAmt * (this.printParam.printParam.etcRate / 100);
        }
      });
      this.purchsAmt = PipeUtil.number(this.printParam.printParam.purchsAmt);
      this.gover = PipeUtil.number(this.printParam.printParam.govper);
      this.prvper = PipeUtil.number(this.printParam.printParam.prvper);
      this.ctyper = PipeUtil.number(this.printParam.printParam.ctyper);
      this.ectper = PipeUtil.number(this.printParam.printParam.ectper);


    

      console.log("여기어나", this.printParam);
      const dlvryDt = this.printParam.printParam.dlvryDt;
      this.displayDlvryDt =
        dlvryDt && !isNaN(new Date(dlvryDt).getTime())
          ? new Date(dlvryDt).toISOString().slice(0, 10) // 유효한 날짜 포맷
          : "&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;"; // 기본값

      const storDt = this.printParam.printParam.dlvryDt;
      this.displayStorDt =
        storDt && !isNaN(new Date(storDt).getTime())
          ? new Date(storDt).toISOString().slice(0, 10) // 유효한 날짜 포맷
          : ""; // 기본값

      console.log(this.printParam.printParam, "확인");
      this.rentlAmt = PipeUtil.number(this.printParam.printParam.rentlAmtTotal);
      this.printParam.printParam.dlvryDt = PipeUtil.timestamp(
        this.printParam.printParam.dlvryDt
      );
      this.printParam.printParam.storDt = PipeUtil.timestamp(
        this.printParam.printParam.storDt
      );
      this.selectDetail();
      // this.selectDetail2();
      this.outputEvent.emit("LOADED");

      const mchnVo = new PotPtmtMchnVo();
      mchnVo.mchnId = this.printParam.printParam.mchnId;
      this.potPtmtMchnService.selectCountList(mchnVo).subscribe((res3) => {
        if (ArrayUtil.isNotEmpty(res3.resultList)) {
          console.log(res3.resultList);
          this.countinfo = res3.resultList;
          this.printParam.printParam.countdlyRentlCnt = this.countinfo[0].countdlyRentlCnt;
          this.printParam.printParam.sumdlyRentlCnt = this.countinfo[0].sumdlyRentlCnt;
        }
      });
    });
  }

  private selectDetail(): void {
    this.detlVo = new PotPtmtMchnVo(); // 입력폼 초기화
    this.detlVo.mchnId = this.printParam.printParam.mchnId;
    this.potPtmtMchnService.selectMchnMgrList(this.detlVo).subscribe((res) => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
      }
    });
  }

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

  private selectDetail2(): void {
    this.potPtmtMchnService.selectTrng(this.detlVo2).subscribe((res) => {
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
