import { Injectable } from '@angular/core';
import { CmmCodeService, CmmWjFlexGridComponent, ObjectUtil } from 'cmm-lib';
import { StatPrintHistoryVo } from '../../stat/print-history/model/stat-print-history-vo';
import { StatPrintHistoryService } from '../../stat/print-history/service/print-history.service';
import * as wjcCore from "@grapecity/wijmo";
import * as wjcGrid from "@grapecity/wijmo.grid";

@Injectable({
  providedIn: 'root'
})
export class ComPrintService {

  constructor(
    private statPrintHistoryService: StatPrintHistoryService,
    private cmmCodeService: CmmCodeService,
  ) { }

  // 임대료 수납대장
  public StorageLedgerPrint(gridList: any) {
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = "임대료 수납대장"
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
      @page { size: A4 landscape; }
      body { font-family: Arial, sans-serif; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid black; padding: 8px; text-align: center; }
      th { background-color: #f2f2f2; }
        </style>
        `;

        // CSS 추가
        doc.append(printStyles);

        // add CSS explicitly (since we can't use copyCss in jsfiddle)
        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append('<h4 style="text-align: center; width: 100%;">임대료 수납대장</h4>');
        doc.append(`
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; width: 100%;">
            <div style="font-size: 12px;">출력일시 : ${currentDate}</div>
            <div>
              <table border="1" style="width: 300px; text-align: center; font-size: 9px;">
                <tbody>
                  <tr>
                    <td width="25%" style="height: 30px;">담당자</td>
                    <td width="25%" style="height: 30px;">담당</td>
                    <td width="25%" style="height: 30px;">과장</td>
                    <td width="25%" style="height: 30px;">소장</td>
                  </tr>
                  <tr>
                    <td width="25%" style="height: 30px;">&nbsp;</td>
                    <td width="25%" style="height: 30px;">&nbsp;</td>
                    <td width="25%" style="height: 30px;">전결</td>
                    <td width="25%" style="height: 30px;">&nbsp;</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        `);
        // add some simple text
        // add a printer-friendly version of a FlexGrid to the document
        let tbl = this._renderTableStorageLedgerPrint(gridList);
        // doc.append(this.flexGrid.hostElement);
        doc.append(tbl);
        // print the document
        setTimeout(() => doc.print(), 200);
      }
    });
  }

  private _renderTableStorageLedgerPrint(gridList: any) {
    let table = `
    <table style="width:99%; border-collapse:collapse; border:0.5px solid black; font-size: 9px; margin-top:10px;">
      <thead>
        <tr>
          <th rowspan="2" width="3.5%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">No</th>
          <th rowspan="2" width="5.3%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">계약<br>년월일</th>
          <th colspan="2" width="18.7%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대 농가 및 작목반</th>
          <th colspan="2" width="18%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대기종(대)</th>
          <th colspan="2" width="8.8%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대기간</th>
          <th colspan="1" rowspan="2" width="5.3%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임작업<br>면적(㎡)</th> 
          <th colspan="1" rowspan="2" width="5.3%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">감면액<br>(원)</th>
          <th colspan="3" width="15.9%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대료(원)</th>
          <th colspan="1" rowspan="2" width="10%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">비고</th>   
        </tr>
        <tr>
          <th width="4.2%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">성명</th>
          <th width="14.5%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">주소</th>
          <th width="14.5%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">기종명</th>
          <th width="3.5%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">대수</th>
          <th width="6%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">기간</th>
          <th width="3.5%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">일수</th>
          <th width="5.3%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">농기계임대료</th>
          <th width="5.3%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">운반비</th>
          <th width="5.3%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">계</th>
        </tr>
      </thead>
    `;
    table += '<tbody>';
    for (let index = 0; index < gridList.length; index++) {
      table += `<tr>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.No}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rcptDt}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.mbrNm}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: left; height: 30px;">${gridList[index]?.roadAddr}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: left; height: 30px;">${gridList[index]?.mchnDtlNm}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.mchnIndex}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentlRange}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentlPerd}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.wkLoad}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.reductionAmt}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentlAmt}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.dlvryAmt}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentlAmtTotal}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
              </tr>   `
    }
    table += `
      <tr>
        <td colspan="5" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.mchnIndexTotal} 건 합계</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.mchnIndexTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.rentlPerdTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.wkLoadTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.reductionAmtTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.rentlTotalAmt}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.dlvryAmtTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.rentlAmtTotalTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
    `
    table += '</tbody>';

    table += '</table>';
    return table;
  }
  // 임대료 수납대장 끝

  // 임대 허가 대장
  public PermissionRegisterPrint(gridList: any) {
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = "임대 허가 대장"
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
      @page { size: A4 landscape; }
      body { font-family: Arial, sans-serif; }
      table { width: 100%; border-collapse: collapse; }
      th, td { border: 1px solid black; padding: 8px; text-align: center; }
      th { background-color: #f2f2f2; }
        </style>
        `;

        // CSS 추가
        doc.append(printStyles);

        // add CSS explicitly (since we can't use copyCss in jsfiddle)
        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append('<h4 style="text-align: center; width: 100%;">농업기계 임대 허가 대장</h4>');
        doc.append(`
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; width: 100%;">
            <div style="font-size: 12px;">출력일시 : ${currentDate}</div>
            <div>
              <table border="1" style="width: 300px; text-align: center; font-size: 9px;">
                <tbody>
                  <tr>
                    <td width="25%" style="height: 30px;">담당자</td>
                    <td width="25%" style="height: 30px;">담당</td>
                    <td width="25%" style="height: 30px;">과장</td>
                    <td width="25%" style="height: 30px;">소장</td>
                  </tr>
                  <tr>
                    <td width="25%" style="height: 30px;">&nbsp;</td>
                    <td width="25%" style="height: 30px;">&nbsp;</td>
                    <td width="25%" style="height: 30px;">전결</td>
                    <td width="25%" style="height: 30px;">&nbsp;</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        `);
        // add some simple text
        // add a printer-friendly version of a FlexGrid to the document
        let tbl = this._renderTablePermissionRegisterPrint(gridList);
        // doc.append(this.flexGrid.hostElement);
        doc.append(tbl);
        // print the document
        setTimeout(() => doc.print(), 200);
      }
    });
  }

  private _renderTablePermissionRegisterPrint(gridList: any) {
    let table = `
    <table style="width:99%; border-collapse:collapse; border:0.5px solid black; font-size: 9px; margin-top:10px;">
      <thead>
        <tr>
          <th rowspan="2" width="2.8%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">No</th>
          <th rowspan="2" width="5.7%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">허가일자</th>
          <th colspan="2" width="17%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">신청인</th>
          <th colspan="3" width="21.8%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대농기계</th>
          <th colspan="2" width="9.8%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대기간</th>
          <th colspan="2" width="13%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대료</th> 
          <th colspan="2" width="17%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임작업내역</th>
          <th colspan="2" width="13%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">반납</th>
        </tr>
        <tr>
          <th width="5%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">성명</th>
          <th width="12%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">주소</th>
          <th width="12%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">기종명</th>
          <th width="7%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">관리번호</th>
          <th width="2.8%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">대수</th>
          <th width="7%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">기간</th>
          <th width="2.8%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">일수</th>
          <th width="7%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">임대료(원)</th>
          <th width="6%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">수납확인</th>
          <th width="10%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">작업내용</th>
          <th width="7%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">면적(㎡)</th>
          <th width="7%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">반납예정일</th>
          <th width="6%" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">반납확인</th>
        </tr>
      </thead>
    `;
    table += '<tbody>';
    for (let index = 0; index < gridList.length; index++) {
      table += `<tr>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.No}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rcptDt}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.mbrNm}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: left; height: 30px;">${gridList[index]?.roadAddr}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: left; height: 30px;">${gridList[index]?.mchnDtlNm}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: left; height: 30px;">${gridList[index]?.mchnIdntNo}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.mchnIndex}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentlRange}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentlPerd}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentlAmtTotal}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">입금완료</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.wkType}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.wkLoad}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.rentEndYmd}</td>
                  <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[index]?.odrStsCd}</td>
              </tr>   `
    }
    table += `
      <tr>
        <td colspan="6" style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">전체접수 ${gridList[0]?.mchnIndexTotal}건, 입금완료 ${gridList[0]?.mchnIndexTotal}건, 입금확인중 0건 <br>, 예약중${gridList[0]?.oder1}건, 출고중 ${gridList[0]?.oder2}건, 완료 ${gridList[0]?.oder3}건</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.mchnIndexTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.rentlPerdTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.rentlAmtTotalTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;">${gridList[0]?.wkLoadTotal}</td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
        <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 30px;"></td>
    `
    table += '</tbody>';

    table += '</table>';
    return table;
  }
  // 임대 허가 대장 끝



  // 순회교육실적
  public TourRepairPerPrint(gridList: any) {
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = "순회 교육 실적"
    deltVo.prvcYn = 'N'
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
    size: A4 landscape;
    margin: 10mm;
  }

  * {
    box-sizing: border-box;
  }

body {
  margin: 0;      
  padding: 0;    
  width: 100%;
  height: 100%;
}

.tableCo {
  width: 99%;
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  display: flex;
  gap: 5px;
}


  .table-box {
    padding: 0;
    margin: 0;
  }

  .table-small {
    flex: 0 0 12%;
  }

  .table-medium {
    flex: 0 0 23%;
  }

  .table-large {
    flex: 0 0 65%;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }

  th, td {
    border: 1px solid #333;
    padding: 5px;
    text-align: center;      /* 가로 중앙 정렬 */
    vertical-align: middle;  /* 세로 중앙 정렬 추가 */
  }

  .bottom-table {
    width: 100%;
  }

  h2 {
    text-align: center;
    font-size: 20px;
    margin: 0;
    position: relative;
    padding-bottom: 10px;
  }

  h2::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    border-bottom: 2px solid #000;
  }
</style>
`;

        // CSS 추가
        doc.append(printStyles);

        // add CSS explicitly (since we can't use copyCss in jsfiddle)
        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append(`
   <div style="position: relative; display: flex; justify-content: flex-end; align-items: center; margin-top: px; height: 60px;">

  <div style="
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-size: 20px;
    font-weight: bold;
    padding-bottom: 10px;
    text-align: center;
  ">
    순 회 교 육 실 적
    <div style="
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      border-bottom: 3px double #333;">
    </div>
  </div>

  <!-- 오른쪽 테이블 -->
  <div style="width: 25%;">
    <table border="1" style="width: 100%; text-align: center; font-size: 9px; border-collapse: collapse;">
      <tbody>
        <tr>
          <td width="25%" style="height: 30px;">담당자</td>
          <td width="25%" style="height: 30px;">담당</td>
          <td width="25%" style="height: 30px;">과장</td>
          <td width="25%" style="height: 30px;">소장</td>
        </tr>
        <tr> 
          <td width="25%" style="height: 30px;">&nbsp;</td>
          <td width="25%" style="height: 30px;">&nbsp;</td>
          <td width="25%" style="height: 30px;">&nbsp;</td>
          <td width="25%" style="height: 30px;">&nbsp;</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>
`);
        // add some simple text
        // add a printer-friendly version of a FlexGrid to the document
        let tbl = this._renderTableTourRepairPerPrint(gridList);
        // doc.append(this.flexGrid.hostElement);
        doc.append(tbl);
        // print the document
        setTimeout(() => doc.print(), 200);
      }
    });
  }

  private _renderTableTourRepairPerPrint(gridList: any) {
    const { dateStr, timeStr } = this.getDateAndTimeString();
    const ymdtotal = Number(this.cmmCodeService.getParam('P_MAIN_REPAIR_DAY'));
    const disttotal = Number(this.cmmCodeService.getParam('P_NUMBER_VILLAGE'));
    const usertotal = Number(this.cmmCodeService.getParam('P_NUMBER_USER'));
    const ymdper = this.calculatePercentage(gridList?.total?.repairYmdCount, ymdtotal);
    const distper = this.calculatePercentage(gridList?.total?.distCount, disttotal);
    const userper = this.calculatePercentage(gridList?.total?.repairCount, usertotal);
    let table = `
   <div>▣ 순회교육 실적</div>
    <div class="tableCo">
        <div class="table-box table-large">
            <table>
                <thead>
                    <tr>
                        <th rowspan="2" style="width:24% height: 25px;"></th>
                        <th colspan="3" style="text-align: center; width:38%">금회</th>
                        <th colspan="3" style="text-align: center; width:38%">누계</th>
                    </tr>
                    <tr>
                        <th style="text-align: center; width:12.3% height: 25px;">계획</th>
                        <th style="text-align: center; width:12.3%">실적</th>
                        <th style="text-align: center; width:12.3%">실적률(%)</th>
                        <th style="text-align: center; width:12.3%">년간계획</th>
                        <th style="text-align: center; width:12.3%">실적</th>
                        <th style="text-align: center; width:12.3%">실적률(%)</th>
                    </tr> 
                </thead>
                <tbody>
                    <tr>
                        <td style="height: 30px;">정비수리일수(일)</td>
                        <td>${gridList?.now?.repairYmdCount}</td>
                        <td>${gridList?.now?.repairYmdCount}</td>
                        <td>100</td>
                        <td>${ymdtotal}</td>
                        <td>${gridList?.total?.repairYmdCount}</td>
                        <td>${ymdper}</td>
                    </tr>
                    <tr>
                        <td style="height: 30px;">마을수</td>
                        <td>${gridList?.now?.distCount}</td>
                        <td>${gridList?.now?.distCount}</td>
                        <td>100</td>
                        <td>${disttotal}</td>
                        <td>${gridList?.total?.distCount}</td>
                        <td>${distper}</td>
                    </tr>
                    <tr>
                        <td style="height: 30px;">현장농어민교육(명)</td>
                        <td>${gridList?.now?.repairCount}</td>
                        <td>${gridList?.now?.repairCount}</td>
                        <td>100</td>
                        <td>${usertotal}</td>
                        <td>${gridList?.total?.repairCount}</td>
                        <td>${userper}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="table-box table-small">
            <table>
                <thead>
                    <tr>
                        <th colspan="2" style="text-align: center; height: 50px;">지원부품</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="height: 30px;">금회</td>
                        <td>${gridList?.now?.partCount}</td>
                    </tr>
                    <tr>
                        <td style="height: 30px;">누계</td>
                        <td>${gridList?.total?.partCount}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="table-box table-medium">
            <table>
                <thead>
                    <tr>
                        <th colspan="2"></th>
                        <th style="text-align: center; height: 25px;">지원금액</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td rowspan="2">유<br>상</td>
                        <td style="height: 18px;">금회</td>
                        <td>${gridList?.now?.paidTotalAmt}</td>
                    </tr>
                    <tr>
                        <td style="height: 18px;">누계</td>
                        <td>${gridList?.total?.paidTotalAmt}</td>
                    </tr>
                    <tr>
                        <td rowspan="2">무<br>상</td>
                        <td style="height: 18px;">금회</td>
                        <td>${gridList?.now?.freeTotalAmt}</td>
                    </tr>
                    <tr>
                        <td style="height: 18px;">누계</td>
                        <td>${gridList?.total?.freeTotalAmt}</td>
                    </tr>
                    <tr>
                        <td rowspan="2">합<br>계</td>
                        <td style="height: 18px;">금회</td>
                        <td>${gridList?.now?.repairTotalAmt}</td>
                    </tr>
                    <tr>
                        <td style="height: 18px;">누계</td>
                        <td>${gridList?.total?.repairTotalAmt}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
    <br/>
    <div>▣ 기종별 실적</div>
    <div class="bottom-table">
        <table>
            <thead>
                <tr>
                    <th rowspan="2" style="text-align: center; width:14%">구분</th>
                    <th colspan="2" style="text-align: center; width:9% style="height: 20px;">수리</th>
                    <th colspan="2" style="text-align: center; width:9%">정비</th>
                    <th colspan="2" style="text-align: center; width:9%">누계</th>
                    <th colspan="2" style="text-align: center; width:9%">지원부품</th>
                    <th colspan="2" style="text-align: center; width:16.6%">유상지원</th>
                    <th colspan="2" style="text-align: center; width:16.6%">무상지원</th>
                    <th colspan="2" style="text-align: center; width:16.6%">합계지원금액</th>
                </tr> 
                <tr>
                    <th style="text-align: center; style="height: 20px;">금회</th>
                    <th style="text-align: center;">누계</th>
                    <th style="text-align: center;">금회</th>
                    <th style="text-align: center;">누계</th>
                    <th style="text-align: center;">금회</th>
                    <th style="text-align: center;">누계</th>
                    <th style="text-align: center;">금회</th>
                    <th style="text-align: center;">누계</th>
                    <th style="text-align: center; width:8.3%">금회</th>
                    <th style="text-align: center; width:8.3%">누계</th>
                    <th style="text-align: center; width:8.3%">금회</th>
                    <th style="text-align: center; width:8.3%">누계</th>
                    <th style="text-align: center; width:8.3%">금회</th>
                    <th style="text-align: center; width:8.3%">누계</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="height: 30px;">경운기</td>
                    <td>${gridList?.A1?.now?.repair ?? ''}</td>
                    <td>${gridList?.A1?.total?.repair ?? ''}</td>
                    <td>${gridList?.A1?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A1?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A1?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A1?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A1?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A1?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A1?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A1?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A1?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A1?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A1?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A1?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">관리지</td>
                    <td>${gridList?.A2?.now?.repair ?? ''}</td>
                    <td>${gridList?.A2?.total?.repair ?? ''}</td>
                    <td>${gridList?.A2?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A2?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A2?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A2?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A2?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A2?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A2?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A2?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A2?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A2?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A2?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A2?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">기타</td>
                    <td>${gridList?.A3?.now?.repair ?? ''}</td>
                    <td>${gridList?.A3?.total?.repair ?? ''}</td>
                    <td>${gridList?.A3?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A3?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A3?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A3?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A3?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A3?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A3?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A3?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A3?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A3?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A3?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A3?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">바인더</td>
                    <td>${gridList?.A4?.now?.repair ?? ''}</td>
                    <td>${gridList?.A4?.total?.repair ?? ''}</td>
                    <td>${gridList?.A4?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A4?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A4?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A4?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A4?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A4?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">방제기</td>
                    <td>${gridList?.A5?.now?.repair ?? ''}</td>
                    <td>${gridList?.A5?.total?.repair ?? ''}</td>
                    <td>${gridList?.A5?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A5?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A5?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A5?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A5?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A5?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A5?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">양수기</td>
                    <td>${gridList?.A6?.now?.repair ?? ''}</td>
                    <td>${gridList?.A6?.total?.repair ?? ''}</td>
                    <td>${gridList?.A6?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A6?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A6?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A6?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A6?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A6?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A6?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A6?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A6?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A6?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A6?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A6?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">원동기</td>
                    <td>${gridList?.A7?.now?.repair ?? ''}</td>
                    <td>${gridList?.A7?.total?.repair ?? ''}</td>
                    <td>${gridList?.A7?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A7?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A7?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A7?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A7?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A7?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A7?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A7?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A7?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A7?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A7?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A7?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">이앙기</td>
                    <td>${gridList?.A8?.now?.repair ?? ''}</td>
                    <td>${gridList?.A8?.total?.repair ?? ''}</td>
                    <td>${gridList?.A8?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A8?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A8?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A8?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A8?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A8?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A8?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A8?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A8?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A8?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A8?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A8?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">콤바인</td>
                    <td>${gridList?.A9?.now?.repair ?? ''}</td>
                    <td>${gridList?.A9?.total?.repair ?? ''}</td>
                    <td>${gridList?.A9?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A9?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A9?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A9?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A9?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A9?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A9?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A9?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A9?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A9?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A9?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A9?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">트랙터</td>
                    <td>${gridList?.A10?.now?.repair ?? ''}</td>
                    <td>${gridList?.A10?.total?.repair ?? ''}</td>
                    <td>${gridList?.A10?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.A10?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.A10?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.A10?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.A10?.now?.partCount ?? ''}</td>
                    <td>${gridList?.A10?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A10?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A10?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A10?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A10?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A10?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.A10?.total?.repairTotalAmt ?? ''}</td>
                </tr>
                <tr>
                    <td style="height: 30px;">10 종 합계</td>
                    <td>${gridList?.now?.repair ?? ''}</td>
                    <td>${gridList?.total?.repair ?? ''}</td>
                    <td>${gridList?.now?.maintenance ?? ''}</td>
                    <td>${gridList?.total?.maintenance ?? ''}</td>
                    <td>${gridList?.now?.repairCount ?? ''}</td>
                    <td>${gridList?.total?.repairCount ?? ''}</td>
                    <td>${gridList?.now?.partCount ?? ''}</td>
                    <td>${gridList?.total?.partCount ?? ''}</td>
                    <td style="text-align: right;">${gridList?.now?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.total?.paidTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.now?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.total?.freeTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.now?.repairTotalAmt ?? ''}</td>
                    <td style="text-align: right;">${gridList?.total?.repairTotalAmt ?? ''}</td>
                </tr>
            </tbody>
        </table>
        <br>
        <div style="border-top: 2px solid #000; height:20px width:100%">${dateStr}&nbsp;${timeStr}</div>
    </div>
  `;
    return table;
  }
  // 임대 허가 대장 끝


  // 순회수리 집계표
  public TourRepairTabulPrint(dataItem: any) {
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = "순회수리 집계표"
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
          margin: 10mm;
        }

        table {
        width: 99%;
      font-size: 12px;
      }

      th, td {
      border: 1px solid #333;
      padding: 5px;
      text-align: center;      /* 가로 중앙 정렬 */
      vertical-align: middle;  /* 세로 중앙 정렬 추가 */
      height : 20px;
      }
      </style>
      `;

        // CSS 추가
        doc.append(printStyles);

        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append(`
          <br/>
          <br/>
        
    <div style="
    font-size: 20px;
    font-weight: bold;
    padding-bottom: 10px;
    text-align: center;
  ">
    <span style="border-bottom: 2px solid #000;">집&nbsp;&nbsp;계&nbsp;&nbsp;표</span>
  </div>`);

        let tbl = this._renderTableTourRepairTabul(dataItem);
        doc.append(tbl);
        setTimeout(() => doc.print(), 200);
        // doc.print();
      }
    });
  }

  private _renderTableTourRepairTabul(dataItem: any) {
    let table = `
        <div>▶&nbsp;집계&nbsp;내역</div>
        <table>
          <tr>
            <td style="width : 10%">집계기간</td>
            <td style="width : 26%">${dataItem.searchKeywordFrom}~${dataItem.searchKeywordTo}</td>
            <td style="width : 10%">교육일수</td>
            <td style="width : 22%">${dataItem.now?.reprYmdCount}일</td>
            <td style="width : 10%">교육인원</td>
            <td style="width : 22%">${dataItem.now?.reprDistCount}개 마을 / ${dataItem.reprList?.length}명</td>
          </tr>
        </table>
        <div style="padding-top: 10px">▶&nbsp;지원&nbsp;내역</div>
         <table>
            <thead>
                <tr>
                    <th colspan="2" style="text-align: center;">유상지원</th>
                    <th colspan="2" style="text-align: center;">무상지원</th>
                    <th colspan="2" style="text-align: center;">합계금액</th>
                </tr> 
                <tr>
                    <th style="text-align: center; width:16.6%">집계기간</th>
                    <th style="text-align: center; width:16.6%">누계</th>
                    <th style="text-align: center; width:16.6%">집계기간</th>
                    <th style="text-align: center; width:16.6%">누계</th>
                    <th style="text-align: center; width:16.6%">집계기간</th>
                    <th style="text-align: center; width:16.6%">누계</th>
                </tr>
            </thead>
            <tbody>
            <tr>
                    <td style="text-align: center;">${dataItem?.now?.paidTotalAmt}</td>
                    <td style="text-align: center;">${dataItem?.total?.paidTotalAmt}</td>
                    <td style="text-align: center;">${dataItem?.now?.freeTotalAmt}</td>
                    <td style="text-align: center;">${dataItem?.total?.freeTotalAmt}</td>
                    <td style="text-align: center;">${dataItem?.now?.reprTotalAmt}</td>
                    <td style="text-align: center;">${dataItem?.total?.reprTotalAmt}</td>
                </tr>
            </tbody>
        </table>
        <div style="padding-top: 10px">▶&nbsp;교육&nbsp;내역</div>
        <table>
            <thead>
                <tr>
                    <th style="text-align: center; width: 4%">번호</th>
                    <th style="text-align: center; width: 9%">교육종류</th>
                    <th style="text-align: center; width: 19%">교육기종</th>
                    <th style="text-align: center; width: 8%">고객명</th>
                    <th style="text-align: center; width: 33%">고객주소</th>
                    <th style="text-align: center; width: 9%">유상액</th>
                    <th style="text-align: center; width: 9%">무상액</th>
                    <th style="text-align: center; width: 9%">합계금액</th>
                </tr>
            </thead>
            <tbody>
  `;
    let index = 1;
    dataItem.reprList.forEach(item => {
      table += `<tr>
      <td style="font-size:10px;">${index}</td>
      <td style="font-size:10px;">순회교육</td>
      <td style="font-size:10px; text-align: left;">&nbsp;${item.mchnNm}</td>
      <td style="font-size:10px;">${item.userNm}</td>
      <td style="font-size:10px; text-align: left;">&nbsp;${item.reprDist}</td>
      <td style="font-size:10px; text-align: right;">${item.paidTotalAmt}</td>
      <td style="font-size:10px; text-align: right;">${item.freeTotalAmt}</td>
      <td style="font-size:10px; text-align: right;">${item.reprAmt}</td>
    </tr>`;
      index += 1;
    });
    table += `<tr>
    <td colspan ="5">정비교육 ${dataItem.now?.maintenance}건, 수리교육 ${dataItem.now?.maintenance}건, 전체교육 ${dataItem.reprList?.length}건</td>
    <td style="text-align: right;">${dataItem.now?.paidTotalAmt}</td>
    <td style="text-align: right;">${dataItem.now?.freeTotalAmt}</td>
    <td style="text-align: right;">${dataItem.now?.reprTotalAmt}</td>
  </tr>
  </tbody>
  </table>
  <div style="padding-top: 10px">▶&nbsp;지원&nbsp;부품&nbsp;내역</div>
  <div>-&nbsp;센터</div>
  <table>
    <thead>
        <tr>
            <th style="text-align: center; width: 8%">고객명</th>
            <th style="text-align: center; width: 19%">기종</th>
            <th style="text-align: center; width: 13%">품번</th>
            <th style="text-align: center; width: 21%">부품명</th>
            <th style="text-align: center; width: 15%">부품규격</th>
            <th style="text-align: center; width: 6%">수불량</th>
            <th style="text-align: center; width: 9%">수불단가</th>
            <th style="text-align: center; width: 9%">수불금액</th>
        </tr>
    </thead>
  `
    dataItem.reprList.forEach(repr => {
      repr.partList.forEach(part => {
        table += `
        <tr>
          <td style="font-size:10px;">${part.userNm}</td>
          <td style="font-size:10px; text-align: left;">&nbsp;${part.mchnGrpAlias}</td>
          <td style="font-size:10px; text-align: left;">&nbsp;${part.partsId}</td>
          <td style="font-size:10px; text-align: left;">&nbsp;${part.partsNm}</td>
          <td style="font-size:10px; text-align: left;">&nbsp;${part.partsSpec}</td>
          <td style="font-size:10px;">${part.reprQty}</td>
          <td style="font-size:10px; text-align: right;">${part.reprUnitAmt}</td>
          <td style="font-size:10px; text-align: right;">${part.reprAmt}</td>
        </tr>
      `
      });
      table += `<tr>
    <td style="font-size:10px;" colspan ="5">${repr.userNm}&nbsp;${repr?.partList.length}&nbsp;종&nbsp;합계</td>
    <td style="font-size:10px;">${repr.partCount}</td>
    <td style="font-size:10px; text-align: right;">${repr.partUnitAmt}</td>
    <td style="font-size:10px; text-align: right;">${repr.reprAmt}</td>
    </tr>`
    });

    table += `<tr>
    <td style="font-size:10px;" colspan ="5">센터&nbsp;전체&nbsp;합계</td>
    <td style="font-size:10px;">${dataItem.now?.partCount}</td>
    <td style="font-size:10px; text-align: right;">${dataItem.now?.partUnitAmt}</td>
    <td style="font-size:10px; text-align: right;">${dataItem.now?.reprTotalAmt}</td>
    </tr>
    </tbody>
    </table>`


    return table;
  }
  // 집계표 끝



  // 순회수리 영수증
  public TourRepairReceiptPrint(dataItem: any) {
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = "순회수리 영수증"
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
            size: A4 landscape; 
            margin: 0;
          }
          .print-page {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 297mm;
  height: 210mm;
  box-sizing: border-box;
  padding-top: 50px;
  position: relative;
  page-break-after: always;
}
          .table-wrapper {
  width: 48%;                   /* ✅ 49%보다 작게 */
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 5px;
  box-sizing: border-box;
}
          .table-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            width: 95%;
            font-size: 12px;
            font-weight: bold;
            margin-bottom: 5px;
          }
          .table-header .title {
            font-size: 30px;
            font-weight: bold;
            text-align: center;
            flex-grow: 1;
          }
          table {
            font-size: 12px;
            width: 95%;
            border-collapse: collapse;
            margin-bottom: 5px;
          }
          th, td {
            border: 1px solid black;
            padding: 8px;
            text-align: center;
          }
          th {
            background-color: #f2f2f2;
          }
          .divider {
            position: absolute;
            left: 50%;
            top: 0;
            bottom: 0;
            width: 0;
            border-left: 1px dashed black;
          }
        </style>
        `;

        // CSS 추가
        doc.append(printStyles);

        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');

        // 부품 리스트를 13개 단위로 나누기
        const partsPerPage = 13;
        const pages = [];
        for (let i = 0; i < dataItem.partList.length; i += partsPerPage) {
          const clone = { ...dataItem };
          clone.partList = dataItem.partList.slice(i, i + partsPerPage);
          pages.push(clone);
        }

        pages.forEach((page, index) => {
          doc.append(`
            <div class="print-page">
              <div class="divider"></div>
        
              <div class="table-wrapper">
                <div class="table-header">
                  <span>${page.reprYmd}</span>
                  <span class="title">영&nbsp;&nbsp;수&nbsp;&nbsp;증</span>
                  <span>(공급자용)</span>
                </div>
                ${this._renderTableTourRepairReceipt(page)}
              </div>
        
              <div class="table-wrapper">
                <div class="table-header">
                  <span>${page.reprYmd}</span>
                  <span class="title">영&nbsp;&nbsp;수&nbsp;&nbsp;증</span>
                  <span>(공급받는자용)</span>
                </div>
                ${this._renderTableTourRepairReceipt(page)}
              </div>
            </div>
        ㄴ  `);
        });
  
        setTimeout(() => doc.print(), 200);
        // doc.print();
      }
    });
  }

  private _renderTableTourRepairReceipt(dataItem: any) {
    let table = `
                  <table>
                    <tr>
                        <td rowspan="2" style="width: 5%">교<br>육<br>자</td>
                        <td style="width: 15%">센터명</td>
                        <td style="width: 35%">농업기술센터</td>
                        <td style="width: 15%">담당자</td>
                        <td style="width: 25%">${dataItem.reprRp}</td>
                    </tr>
                    <tr>
                        <td>전화번호</td>
                        <td colspan="3">tel.054-974-0855 / Fax.054-975-3815</td>
                    </tr>
                    <tr>
                        <td rowspan="2">교<br>육<br>자</td>
                        <td>이름</td>
                        <td>&nbsp;${dataItem.userNm}</td>
                        <td>전화번호</td>
                        <td>&nbsp;${dataItem.phoneNumber}</td>
                    </tr>
                    <tr>
                        <td>주소</td>
                        <td style="text-align: left;">&nbsp;경북 칠곡군 ${dataItem.reprDist}</td>
                        <td>핸드폰</td>
                        <td>&nbsp;${dataItem.mobileNumber}</td>
                    </tr>
                    <tr>
                        <td rowspan="4">교<br>육<br>정<br>보</td>
                        <td>교육종류</td>
                        <td colspan="3" style="text-align: left;">&nbsp;순회교육</td>
                    </tr>
                    <tr>
                        <td>교육기종</td>
                        <td colspan="3" style="text-align: left;">&nbsp;${dataItem.mchnNm}</td>
                    </tr>
                    <tr>
                        <td>불량명</td>
                        <td colspan="3" style="text-align: left;">&nbsp;${dataItem.defectNm}</td>
                    </tr>
                    <tr>
                        <td>처리</td>
                        <td colspan="3" style="text-align: left;">&nbsp;${dataItem.reprCntnts}</td>
                    </tr>
                </table>
                <table>
                    <tr>
                        <td>부&nbsp;&nbsp;품&nbsp;&nbsp;-&nbsp;&nbsp;규&nbsp;&nbsp;격</td>
                        <td>수량</td>
                        <td>단가</td>
                        <td>금액</td>
                    </tr>
                    <tr>
                        <td colspan="4" style="text-align: left; border-top: none; border-bottom: none;">▶센터◀</td>
                    </tr>
    `;
    for (let index = 0; index < dataItem.partList.length; index++) {
      table += `
        <tr>
          <td style="border: 0.5px solid black; padding: 5px; text-align: left; height: 20px; line-height: 16px; border-top: none; border-bottom: none; border-right: none;">
            ${dataItem.partList[index]?.partsNm} | ${dataItem.partList[index]?.partsSpec}
          </td>
          <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 20px; line-height: 16px; border: none;">
            ${dataItem.partList[index]?.reprQty}
          </td>
          <td style="border: 0.5px solid black; padding: 5px; text-align: right; height: 20px; line-height: 16px; border: none;">
            ${dataItem.partList[index]?.reprUnitAmt}
          </td>
          <td style="border: 0.5px solid black; padding: 5px; text-align: right; height: 20px; line-height: 16px; border-top: none; border-bottom: none; border-left: none;">
            ${dataItem.partList[index]?.reprAmt}
          </td>
        </tr>
      `;
    }

    const minRows = 13;
    const currentRows = dataItem.partList.length;

    if (currentRows < minRows) {
      for (let i = 0; i < (minRows - currentRows); i++) {
        table += `
          <tr>
            <td style="border: 0.5px solid black; padding: 5px; text-align: left; height: 20px; line-height: 16px; border-top: none; border-bottom: none; border-right: none;">&nbsp;</td>
            <td style="border: 0.5px solid black; padding: 5px; text-align: center; height: 20px; line-height: 16px; border: none;">&nbsp;</td>
            <td style="border: 0.5px solid black; padding: 5px; text-align: right; height: 20px; line-height: 16px; border: none;">&nbsp;</td>
            <td style="border: 0.5px solid black; padding: 5px; text-align: right; height: 20px; line-height: 16px; border-top: none; border-bottom: none; border-left: none;">&nbsp;</td>
          </tr>
        `;
      }
    }
    table += `
              <tr>
                <td colspan="4" style="text-align: center; border-top: none; border-bottom: none; font-size:30px">
                    칠곡군 농업기술센터&nbsp;&nbsp;
                </td>
              </tr>
              <div style="position: relative; width: 100%;">
              <img src="/amr/angular/assets/img/img_seal.bmp" style="position: absolute; top: 360px; left: 380px; z-index: -100;width: 80px; height: auto;">
              </div>
              <tr>  
                <td colspan="4" style="text-align: right; border-top: none; border-bottom: none;">
                  센터 소계 : ${dataItem.totalAmt}
                </td>
              </tr>
                </table>
                <table>
                    <tr>
                        <td rowspan="2" style="width:7.5%">수량</td>
                        <td rowspan="2" style="width:16.5%">${dataItem.partCount}</td>
                        <td style="width:13%">무상</td>
                        <td style="text-align: right; width:25%">${dataItem.freeTotalAmt}</td>
                        <td tyle="width:13%">교육비</td>
                        <td style="text-align: right; width:25%">0</td>
                    </tr>
                    <tr>
                        <td>유상</td>
                        <td style="text-align: right;">${dataItem.paidTotalAmt}</td>
                        <td>전체</td>
                        <td style="text-align: right;">${dataItem.totalAmt}</td>
                    </tr>
                </table>
    `
    return table;
  }
  // 순회수리 영수증 끝



  // 임대사실확인서
  public CnfrmRntlPrint(dataItem: any) {
    const deltVo = new StatPrintHistoryVo();
    let now = new Date();
    let currentDate = now.toLocaleString();
    const Pname = localStorage.getItem('printuserNm');
    deltVo.printNm = "임대사실확인서"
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
          margin: 10mm;
        }

        table {
        width: 99%;
      font-size: 15px;
      }

      th, td {
      border: 1px solid #333;
      padding: 5px;
      text-align: center;      /* 가로 중앙 정렬 */
      vertical-align: middle;  /* 세로 중앙 정렬 추가 */
      height : 25px;
      }
      </style>
      `;

        // CSS 추가
        doc.append(printStyles);

        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        doc.append(`
    <div style="
    font-size: 25px;
    font-weight: bold;
    padding-bottom: 10px;
    text-align: center;
  ">
    <span>농기계&nbsp;임대&nbsp;사실&nbsp;확인서</span>
    <br/>
    <br/>
  </div>`);

        let tbl = this._renderTableCnfrmRntlPrint(dataItem);
        doc.append(tbl);
        setTimeout(() => doc.print(), 200);
        // doc.print();
      }
    });
  }

  private _renderTableCnfrmRntlPrint(dataItem: any) {
    const now = this.getCurrentDateFormatted();
    let table = `
      <table>
        <tr>
          <td rowspan="3">농기계<br>소유자</td>
          <td>이&nbsp;&nbsp;름</td>
          <td style="text-align: left;">&nbsp;청도군농업기술센터</td>
        </tr>
        <tr>
          <td>주&nbsp;&nbsp;소</td>
          <td style="text-align: left;">&nbsp;${dataItem[0].rentlOffCdjuso}</td>
        </tr>
        <tr>
          <td>연락처</td>
          <td style="text-align: left;">&nbsp;${dataItem[0].rentlOffCdNm}</td>
        </tr>
        <tr>
          <td rowspan="3">농기계<br>사용자</td>
          <td>이&nbsp;&nbsp;름</td>
          <td style="text-align: left;">&nbsp;${dataItem[0].mbrNm}</td>
        </tr>
        <tr>
          <td>주&nbsp;&nbsp;소</td>
          <td style="text-align: left;">&nbsp;${dataItem[0].roadNoAddr}</td>
        </tr>
        <tr>
          <td>연락처</td>
          <td style="text-align: left;">&nbsp;${dataItem[0].phoneNumber}/${dataItem[0].mobileNumber}</td>
        </tr>
      </table>
      <br>
      <table>
        <thead>
          <tr>
            <th style="text-align: center;  height : 40px; width: 6%">No.</th>
            <th style="text-align: center;  height : 40px; width: 24%">농기계명</th>
            <th style="text-align: center;  height : 40px; width: 6%">대수</th>
            <th style="text-align: center;  height : 40px; width: 14%">사용료</th>
            <th style="text-align: center;  height : 40px; width: 18%">사용기간</th>
            <th style="text-align: center;  height : 40px; width: 18%">작업종류</th>
            <th style="text-align: center;  height : 40px; width: 14%">작업면적<br>(Ha)</th>
          </tr>
        </thead>
        <tbody>
    `
    for (let index = 0; index < dataItem.length; index++) {
      console.log("index", index)
      table += `
      <tr>
        <td style="height : 40px;">${index + 1}</td>
        <td style="text-align: left;">&nbsp;${dataItem[index].mchnDtlNm}</td>
        <td>1</td>
        <td style="text-align: right;">${dataItem[index].rentlAmtBasic}&nbsp;</td>
        <td style="text-align: left;  white-space: normal; word-break: keep-all;">${dataItem[index].rentBgnYmd} ~ ${dataItem[index].rentEndYmd}(${dataItem[index].rentlPerd}일)</td>
        <td style="text-align: left;">&nbsp;${dataItem[index].wkType}</td>
        <td>${dataItem[index].wkLoad}</td>
      </tr>`
    }
    table += `
    <tr>
        <td colspan ="2" style="height : 40px;">${dataItem.length}건 합계</td>
        <td>${dataItem.length}</td>
        <td style="text-align: right;">${dataItem[0].rentlAmtTotalAll}&nbsp;</td>
        <td style="text-align: center;  white-space: normal; word-break: keep-all;">${dataItem[0].rentlPerdTotal}일</td>
        <td style="text-align: left;"></td>
        <td>${dataItem[0].wkLoadAll}</td>
      </tr>
    </tbody>
     </table>
     <br>
     <div style="text-align: center;">청도군농기계임대 설치·운영조례 제 조 제 1항에 의거 농기계 임대를 위와 같이 사용 하였음을 증명합니다.</div>
     <br><br>
     <div style="text-align: center;">${now}</div>
     <br><br>
     <div style="text-align: center;">청도군수 인 또는 성명</div>
     <img src="/amr/angular/assets/img/img_seal.bmp" style="position: relative; top: -50px; left: 350px; z-index: -100;width: 80px; height: auto;">
    `
    return table;
  }
  // 임대사실확인서




  // 오늘날짜 오전 오후
  public getDateAndTimeString(): { dateStr: string; timeStr: string } {
    const now = new Date();

    // 날짜 포맷: YYYY-MM-DD (or 다른 포맷 원하면 수정 가능)
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // 0부터 시작이니까 +1
    const date = String(now.getDate()).padStart(2, '0');

    const dateStr = `${year}-${month}-${date}`; // or `${year}년 ${month}월 ${date}일`도 가능

    // 시간 구하기
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');

    // 오전/오후
    const ampm = hours >= 12 ? '오후' : '오전';
    hours = hours % 12;
    hours = hours ? hours : 12; // 0시는 12시로 표기

    const timeStr = `${ampm} ${hours}시 ${minutes}분`;

    return { dateStr, timeStr };
  }

  //퍼센트 구하는 함수
  public calculatePercentage(numerator: number, denominator: number): number {
    const num = Number(String(numerator).replace(/,/g, ''));
    const den = Number(String(denominator).replace(/,/g, ''));

    if (den > 0) {
      return Math.floor((num / den) * 100);
    } else {
      return 0;
    }
  }

  //현재날짜
  public getCurrentDateFormatted(): string {
    const now = new Date();

    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const date = now.getDate().toString().padStart(2, '0');

    return `${year}년 ${month}월 ${date}일`;
  }
}