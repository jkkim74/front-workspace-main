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
@Injectable({
  providedIn: 'root'
})
export class MchnManagementService {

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
  ) { }

  // 임대차 계약서
  public async MchnManagementPrint(dataItem: any) {
    this.imgSrc0 = null;
    this.imgSrc1 = null;
    this.detlVo = new PotPtmtMchnVo();
    dataItem.reptPhNo = atob(dataItem.reptPhNo);
    dataItem.reptPhNo = PipeUtil.phone(dataItem.reptPhNo, 'normal');
    if (ObjectUtil.isNotEmpty(dataItem.picFilepath)) {
      await this.selectFileInfo(dataItem.picFilepath, 0);
    }
    if (ObjectUtil.isNotEmpty(dataItem.picFilepath1)) {
      await this.selectFileInfo(dataItem.picFilepath1, 1);
    }
    this.MchnManagementPrintC(dataItem);
  }


  public MchnManagementPrintC(dataItem: any) {
    console.log("dataItem", dataItem)
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    deltVo.printNm = "농기계 관리대장"
    deltVo.prvcYn = 'Y'
    deltVo.printTypeCd = "PRT003";
    deltVo.frstRgsrDttm = now.toISOString();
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
              <br />
              <br />
              <br />
              <table cellspacing="0px" cellpadding="0px" width="700px" height="56px" border="1"
                style="margin:auto;border-collapse:collapse; border: hidden;">
                <tr>
                  <td colspan="10" valign="middle" style="width:730px; height:1px; border-top: hidden; border-right: hidden;">
                    <h1 style="text-align:center;">
                      <span style="font-size:28px; font-weight:bold;">임대 농기계 관리대장</span>
                    </h1>
                  </td>
                </tr>
              </table>
              <table>
                 <tr>
                  <td style="width: 20%; text-align: center;">관리번호</td>
                  <td style="width: 80%;">${dataItem.mchnDtlNm}</td>
                 </tr>
              </table>
              <br/>
               <table>
                  <tr>
                    <td style="width: 20%; text-align: center;">구입 금액</td>
                    <td colspan="4" style="width: 80%; border: none;"></td>
                  </tr>
                  <tr>
                    <td style="width: 20%; text-align: center;">계(100%)</td>
                    <td style="width: 20%; text-align: center;">국비(${dataItem.govSpptRate}%)</td>
                    <td style="width: 20%; text-align: center;">도비(${dataItem.prvSpptRate}%)</td>
                    <td style="width: 20%; text-align: center;">시(군)비(${dataItem.ctySpptRate}%)</td>
                    <td style="width: 20%; text-align: center;">기타비(${dataItem.etcRate}%)</td>
                  </tr>
                  <tr>
                    <td style="width: 20%; text-align: center;">${dataItem.purchsAmt}원</td>
                    <td style="width: 20%; text-align: center;">${dataItem.govper}원</td>
                    <td style="width: 20%; text-align: center;">${dataItem.prvper}원</td>
                    <td style="width: 20%; text-align: center;">${dataItem.ctyper}원</td>
                    <td style="width: 20%; text-align: center;">${dataItem.ectper}원</td>
                  </tr>
              </table>
              <br/>
              <br/>
              <table>
                <tr>
                  <td colspan=2 style="width: 20%; text-align: center;">구입 년월일</td>
                  <td style="width: 30%; text-align: center;">${dataItem.purchsYmd}</td>
                  <td style="width: 20%; text-align: center;">형식명</td>
                  <td style="width: 30%; text-align: center;">${dataItem.formNm}</td>
                </tr>
                 <tr>
                  <td colspan=2 style="width: 20%; text-align: center;">규격</td>
                  <td style="width: 30%; text-align: center;">${dataItem.amdType}</td>
                  <td style="width: 20%; text-align: center;">제조번호</td>
                  <td style="width: 30%; text-align: center;">${dataItem.mchnIdntNo}</td>
                </tr>
                 <tr>
                  <td colspan=2 style="width: 20%; text-align: center;">성능</td>
                  <td colspan=3>${dataItem.mchnDtlNm}&nbsp;(${dataItem.amdType})</td>
                </tr>
                 <tr>
                  <td colspan=2 style="width: 20%; text-align: center;">주요 특징</td>
                  <td colspan=3>
                    내구연한 : ${dataItem.drblTrm}<br/>
                    지    역 : 농업기술센터 / 타지역 임대 불가능<br/>
                    최대예약일 : ${dataItem.cntnRentlCnt}<br/>
                    일일 임대 횟수 : ${dataItem.maxRentlCnt}<br/>
                    정비 일수 : ${dataItem.examTrm}<br/>
                    보험정보 : 농기계종합보험
                  </td>
                </tr>
                 <tr>
                  <td rowspan=3 style="width: 10%; text-align: center;">제조회사<br/>구입처</td>
                  <td style="width: 10%; text-align: center;">회사명</td>
                  <td colspan=3>${dataItem.companyNm}</td>
                </tr>
                <tr>
                  <td style="width: 10%; text-align: center;">전화번호</td>
                  <td colspan=3>${dataItem.reptPhNo}</td>
                </tr>
                <tr>
                  <td style="width: 10%; text-align: center;">홈페이지</td>
                  <td colspan=3></td>
                </tr>
              </table>
              <br/>
              <br/>
              <table>
                <tr>
                  <td colspan=2 style="width: 50%; text-align: center;">사&nbsp;&nbsp;&nbsp;&nbsp;진</td>
                </tr>
                <tr>
                  <td style="width: 50%; text-align: center;">임대 농기계</td>
                  <td style="width: 50%; text-align: center;">관리번호 명판</td>
                </tr>
                <tr>
                  <td style="width: 50%; height : 250px; text-align: center;">
                    <img src="${this.imgSrc0}" onerror="this.src='/amr/angular/assets/img/no_background.png'" alt="Image" style="height: 230px; width: 90%;"/>
                  </td>
                  <td style="width: 50%; height : 250px; text-align: center;">
                    <img src="${this.imgSrc1}" onerror="this.src='/amr/angular/assets/img/no_background.png'" alt="Image" style="height: 230px; width: 90%;"/>
                  </td>
                </tr>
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
            this.imgSrc0 = `/amr/upload/${conVo[0]?.filePathNm}/${conVo[0]?.saveFileNm}`;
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
