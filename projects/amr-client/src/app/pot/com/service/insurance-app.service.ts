import { Injectable } from '@angular/core';
import { StatPrintHistoryService } from '../../stat/print-history/service/print-history.service';
import { PotMbmtMemberService } from '../../rtmt/mbmt/service/pot-mbmt-member.service';
import { PotRtmtReceComService } from '../../rtmt/rece/service/pot-rtmt-rececom.service';
import { ArrayUtil, CmmCodeService, CmmFileService, DateUtil, ObjectUtil, PipeUtil } from 'cmm-lib';
import { StatPrintHistoryVo } from '../../stat/print-history/model/stat-print-history-vo';
import * as wjcCore from "@grapecity/wijmo";
import { PotRtmtReceVo } from '../../rtmt/rece/model/pot-rtmt-rece-vo';
import { firstValueFrom } from 'rxjs';
import { PotPtmtMchnVo } from '../../ptmt/mchn/model/pot-ptmt-mchn-vo';
import { data } from 'jquery';
import { PotPtmtRepaVo } from '../../ptmt/repa/ptmt-repa-mgr/model/pot-ptmt-repa-vo';
import { PotPtmtRepaService } from '../../ptmt/repa/ptmt-repa-mgr/service/pot-ptmt-repa.service';
import { PotPtmtMchnService } from '../../ptmt/mchn/service/pot-ptmt-mchn.service';
@Injectable({
  providedIn: 'root'
})
export class InsuranceAppService {

  public visibleRepairInfo: Array<any> = [];
  public endRepairInfo: Array<any> = [];
  public seendRepairInfo: Array<any> = [];
  public countyn = false;
  public repairinfo: any;
  public countinfo: any;
  public countdlyRentlCnt: string;
  public sumdlyRentlCnt: string;
  public detlVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public imgSrc0: any;
  public imgSrc1: any;
  public img = new Image();
  public img2 = new Image();

  constructor(
    private statPrintHistoryService: StatPrintHistoryService,
    private potMbmtMemberService: PotMbmtMemberService,
    private potRtmtReceComService: PotRtmtReceComService,
    private cmmFileService: CmmFileService,
    private cmmCodeService: CmmCodeService,
    private potPtmtMchnService: PotPtmtMchnService,
    private potPtmtRepaService: PotPtmtRepaService,
  ) { }

  // 임대차 계약서
  public async insuranceAppPrint(dataItem: any) {
    this.imgSrc0 = null;
    this.imgSrc1 = null;
    this.detlVo = new PotPtmtMchnVo();
    // dataItem.reptPhNo = atob(dataItem.reptPhNo);
    // dataItem.reptPhNo = PipeUtil.phone(dataItem.reptPhNo, 'normal');
    if (ObjectUtil.isNotEmpty(dataItem.picFilepath)) {
      await this.selectFileInfo(dataItem.picFilepath, 0);
    }
    if (ObjectUtil.isNotEmpty(dataItem.picFilepath1)) {
      await this.selectFileInfo(dataItem.picFilepath1, 1);
    }
    this.insuranceManagementAppPrint(dataItem);
  }


  public insuranceManagementAppPrint(dataItem: any) {
    console.log("dataItem", dataItem)
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    deltVo.printNm = "농기계 관리대장"
    deltVo.prvcYn = 'Y'
    deltVo.printTypeCd = "PRT003";
    deltVo.frstRgsrDttm = now.toISOString();

    const repaVo = new PotPtmtRepaVo();
    const mcVo = new PotPtmtMchnVo();
    mcVo.mchnId = dataItem.mchnId;
    repaVo.mchnId = dataItem.mchnId;
    dataItem.purchsAmt = PipeUtil.number(dataItem.purchsAmt);
    dataItem.govper = PipeUtil.number(dataItem.govper);
    dataItem.prvper = PipeUtil.number(dataItem.prvper);
    dataItem.ctyper = PipeUtil.number(dataItem.ctyper);
    dataItem.ectper = PipeUtil.number(dataItem.ectper);
    this.potPtmtRepaService.selectTrngList(repaVo).subscribe((res2) => {
      if (ArrayUtil.isNotEmpty(res2.resultList)) {
        this.repairinfo = res2.resultList;
        dataItem.examTrm = res2.resultList.length;
        if (this.repairinfo.length < 12) {
          this.countyn = false;
          this.visibleRepairInfo = this.repairinfo.slice(0, 11);
          console.log("tset1", this.visibleRepairInfo);
          for (let i = 0; i < this.visibleRepairInfo.length; i++) {
            this.visibleRepairInfo[i].sumAmt = PipeUtil.number(this.visibleRepairInfo[i].sumAmt);

          }
        } else if (this.repairinfo.length < 39) {
          this.countyn = true;
          this.visibleRepairInfo = this.repairinfo.slice(0, 11);
          this.endRepairInfo = this.repairinfo.slice(11, 38);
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
        } else {
          this.countyn = true;
          this.visibleRepairInfo = this.repairinfo.slice(0, 11);
          this.endRepairInfo = this.repairinfo.slice(11, 39);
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
      }
      else {
        console.log("여기3", res2.resultList.length)
        this.visibleRepairInfo = res2.resultList;
        this.endRepairInfo = res2.resultList;
        dataItem.examTrm = res2.resultList.length;
      }
    });
    const mchnVo = new PotPtmtMchnVo();
    mchnVo.mchnId = dataItem.mchnId;

    this.potPtmtMchnService.selectCountList(mchnVo).subscribe((res3) => {
      if (ArrayUtil.isNotEmpty(res3.resultList)) {
        console.log("tete" < res3.resultList);
        this.countinfo = res3.resultList;
        dataItem.countdlyRentlCnt = this.countinfo[0].countdlyRentlCnt;
        dataItem.sumdlyRentlCnt = this.countinfo[0].sumdlyRentlCnt;
      }
    });

    this.statPrintHistoryService.insertPrintHis(deltVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        // create PrintDocument
        let doc = new wjcCore.PrintDocument({
          // title: 'PrintDocument Test',
          copyCss: false // prevent cross-origin issues in jsfiddle ,

        });
        let printStyles = `
              <style>
                @page { 
                  size: A4; 
                  margin: 0;
                }
                @font-face {
                  font-family: 'ChosunGu';
                  src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_20-04@1.0/ChosunGu.woff') format('woff');
                  font-weight: normal;
                  font-style: normal;
                }
                table {
                  width: 99%;
                }
                th, td {
                  border: 1px solid #333;
                  padding: 10px;
                  vertical-align: middle;  /* 세로 중앙 정렬 추가 */
                  height : 24px;
                }
                td.yellow-bg {
                  background-color: yellow !important;
                  text-align: center;
                }
              </style>
              `;

        // CSS 추가
        doc.append(printStyles);

        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append(`
            <div class="print" style="page-break-after:always; margin: 10mm 10mm 0mm 10mm; font-family: 고딕;">
              <table cellspacing="0px" cellpadding="0px" width="700px" height="56px" border="1"
                style="margin:auto;border-collapse:collapse; border: hidden;">
                <tr>
                  <td colspan="10" valign="middle" style="width:730px; height:1px; border-top: hidden; border-right: hidden;">
                    <h1 style="text-align:center;">
                      <span style="font-size:28px; font-weight:bold;">${dataItem.mchnDtlNm}</span>
                    </h1>
                  </td>
                </tr>
              </table>
              <br/>
              <br/>
              <table>
                 <tr>
                  <td style="width: 40px; height: 40px; text-align: center;">관리번호</td>
                  <td colspan="3" style="width: 130px;">${dataItem.mchnId}</td>
                  <td rowspan="6" style="width: 130px;">
                      <img src="${this.imgSrc0}" alt="Image"
                      style="width: 100%; height: 50mm; object-fit: cover"/>
                  </td>
                 </tr>
                 <tr>
                  <td style="width: 40px; height: 40px; text-align: center;">종류</td>
                  <td colspan="3" style="width: 130px;">${dataItem.usgTpCd} | ${dataItem.workNm}</td>
                </tr>
                 <tr>
                  <td style="width: 40px; text-align: center;">기번</td>
                  <td colspan="3" style="width: 130px;">${dataItem.mchnIdntNo}</td>
                </tr>
                 <tr>
                  <td style="width: 40px; height: 40px; text-align: center;">기종</td>
                  <td colspan="3" style="width: 130px;">${dataItem.mchnDtlNm}(${dataItem.formNm})</td>
                </tr>
                 <tr>
                  <td style="width: 40px; height: 40px; text-align: center;">규격</td>
                  <td colspan="3" style="width: 130px;">${dataItem.amdType}</td>
                </tr>
                 <tr>
                  <td style="width: 40px; text-align: center;">내구연한</td>
                  <td style="width: 80px;">${dataItem.drblTrm}년</td>
                  <td style="width: 40px; text-align: center;">구입일자</td>
                  <td style="width: 80px; text-align: center;">${dataItem.purchsYmd}</td>
                </tr>
              </table>
               <table style="border-top: hidden;">
                  <tr>
                    <td rowspan="2" style="width: 77px; height: 40px; text-align: center;">구입<br/>정보</td>
                    <td style="width: 200px; text-align: center;">구입금액(100%)</td>
                    <td style="height: 40px; text-align: center;">구입금액(${dataItem.govSpptRate}%)</td>
                    <td style="height: 40px; text-align: center;">구입금액(${dataItem.prvSpptRate}%)</td>
                    <td style="height: 40px; text-align: center;">구입금액(${dataItem.ctySpptRate}%)</td>
                    <td style="height: 40px; text-align: center;">구입금액(${dataItem.etcRate}%)</td>
                  </tr>
                  <tr>
                    <td style="height: 40px; text-align: center;">${dataItem.purchsAmt}원</td>
                    <td style="height: 40px; text-align: center;">${dataItem.govper}원</td>
                    <td style="height: 40px; text-align: center;">${dataItem.prvper}원</td>
                    <td style="height: 40px; text-align: center;">${dataItem.ctyper}원</td>
                    <td style="height: 40px; text-align: center;">${dataItem.ectper}원</td>
                  </tr>
              </table>
              <table style="border-top: hidden;">
                 <tr>
                  <td style="width: 77px; text-align: center;">임대<br/>정보</td>
                  <td>
                    지    역 : ${dataItem.rentloffname} / 타지역 임대 불가능<br/>
                    최대예약일 : ${dataItem.maxRentlCnt}<br/>
                    일일 임대 횟수 : ${dataItem.dlyRentlCnt}<br/>
                    정비 일수 : ${dataItem.examTrm}<br/>
                    운용 횟수 : ${dataItem.countdlyRentlCnt}<br/>
                    운용 일수 : ${dataItem.sumdlyRentlCnt}
                  </td>
                </tr>
              </table>
              <br/>
              <table
                cellspacing="0px"
                cellpadding="0px;"
                style="font-family: 굴림; font-weight: 700; font-size: 16px"
              >
                <tr>
                  <td style="width: 4%; height: 40px; text-align: center;">No</td>
                  <td style="width: 15%; text-align: center;">정비일자</td>
                  <td style="width: 66%; text-align: center;">내역</td>
                  <td style="width: 15%; text-align: center;">소요금액</td>
                </tr>`);
        for (let i = 0; i < this.visibleRepairInfo.length; i++) {
          const repa = this.visibleRepairInfo[i];
          doc.append(`
                <tr height="40">
                  <td width="4%" style="text-align: center">${i + 1}</td>
                  <td width="16%" style="text-align: center">${repa.reprYmd}</td>
                  <td width="64%" style="text-align: left">▶ ${repa.reprCntnts}</td>
                  <td width="16%" style="text-align: right">${repa.sumAmt}</td>
                </tr>
                `);
        }
        if(this.endRepairInfo.length > 0){
          doc.append(`
             </table>
            <br/>
            <br/>
            <br/>
            <br/>
              <table
                cellspacing="0px"
                cellpadding="0px;"
                style="font-family: 굴림; font-weight: 700; font-size: 16px"
              >
                <tr>
                  <td style="width: 4%; height: 40px; text-align: center;">No</td>
                  <td style="width: 15%; text-align: center;">정비일자</td>
                  <td style="width: 66%; text-align: center;">내역</td>
                  <td style="width: 15%; text-align: center;">소요금액</td>
                </tr>
                `);
        }
        for (let i = 0; i < this.endRepairInfo.length; i++) {
          const repa = this.endRepairInfo[i];
          doc.append(`
                <tr height="40">
                  <td width="4%" style="text-align: center">${i + 12}</td>
                  <td width="16%" style="text-align: center">${repa.reprYmd}</td>
                  <td width="64%" style="text-align: left">▶ ${repa.reprCntnts}</td>
                  <td width="16%" style="text-align: right">${repa.sumAmt}</td>
                </tr>
                `);
        }
        doc.append(`
              </table>
            </div>
                             `);
        const totalImages = 2;
        let loadedCount = 0;
        const tryPrint = () => {
          loadedCount++;
          console.log("loadedCount", loadedCount)
          if (loadedCount === totalImages) {
            const waitForIframeFonts = () => {
              const iframeDoc = doc['_iframe']?.contentDocument;

              if (iframeDoc && iframeDoc.fonts && iframeDoc.fonts.status === 'loaded') {
                console.log("📌 iframe 내부 폰트 이미 로딩 완료 → 바로 출력");
                doc.print();
              } else if (iframeDoc?.fonts) {
                iframeDoc.fonts.ready.then(() => {
                  console.log("📌 iframe 내부 폰트 로딩 완료 후 출력");
                  doc.print();
                });
              } else {
                requestAnimationFrame(waitForIframeFonts);
              }
            };

            waitForIframeFonts();
          }
        };

        this.img = new Image();
        this.img2 = new Image();

        this.img.onload = tryPrint;
        this.img.onerror = tryPrint;
        this.img2.onload = tryPrint;
        this.img2.onerror = tryPrint;

        // ✅ src는 onload 바인딩 이후!
        this.img.src = this.imgSrc0;
        this.img2.src = this.imgSrc1;

        // ✅ 캐시 처리도 추가
        if (this.img.complete) tryPrint();
        if (this.img2.complete) tryPrint();
        // doc.print();
      }
    });
  }

  private async selectFileInfo(atchFileId: string, number: number): Promise<void> {
    console.log("1");
    return new Promise((resolve) => {
      console.log("2");
      this.cmmFileService.selectFiles(atchFileId).subscribe(async res => {
        console.log("3");
        if (ArrayUtil.isNotEmpty(res.result)) {
          console.log("4");
          let conVo = JSON.parse(JSON.stringify(res.result));
          console.log("6");
          if (number == 0) {
            this.imgSrc0 = `/amr/upload/${conVo[0]?.filePathNm}/${conVo[0].saveFileNm}`;
            console.log("7", this.imgSrc0)
          }
          else if (number == 1) {
            this.imgSrc1 = `/amr/upload/${conVo[0]?.filePathNm}/${conVo[0]?.saveFileNm}`;
          }
        }
        resolve(); // 완료!
      });
    });
  }
}
