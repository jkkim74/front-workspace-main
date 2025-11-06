import { OnDestroy, Output, EventEmitter, ElementRef, Directive, Component, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { ObjectUtil } from '../../utils/ObjectUtil';
import { ActivatedRoute, Router } from '@angular/router';
import { PlatformLocation } from '@angular/common';
import * as wjcPdf from '@grapecity/wijmo.pdf';
import * as wjcGridXlsx from '@grapecity/wijmo.grid.xlsx';
import * as wjcXlsx from '@grapecity/wijmo.xlsx';
import * as pdf from '@grapecity/wijmo.pdf';
import * as gridPdf from '@grapecity/wijmo.grid.pdf';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { CmmWjFlexGridComponent } from '../../wijmo/cmm-wj-flex-grid/cmm-wj-flex-grid.component';
import { PipeUtil } from '../../utils/PipeUtil';
import { PrintHistoryVo } from '../../model/PrintHistoryVo';
import { CmmPrintHistoryService } from '../../services/cmm-print-hitory.service';

/**
 * Composant de base
 *
 * Jeong SeungJin
 */
@Component({
  template: ''
})
export class CmmBase implements OnDestroy {
  /** PageHeader visible */
  public headerVisible = true; // !==화면 컴포넌트의 PageHeader를 보여줄지 여부==!
  /** fieldSet readOnly */
  public fieldReadOnly = false; // !==fieldSet으로 잡힌 영역에 대한 readOny여부를 결정==!
  /** paramètre de composant */
  public dataParameter: any; // !==컴포넌트 로딩시 해당 컴포넌트에 데이터 전달==!
  /** subscribe */
  public sub?: Subscription;
  /** screen id */
  public _scrnId = '';

  private CmmPrintHistoryService = inject(CmmPrintHistoryService);

  /** component output event */
  @Output() outputEvent = new EventEmitter<any>();

  constructor(
    protected _elRef?: ElementRef,
    protected _router?: Router,
    protected _route?: ActivatedRoute,
    private _platformLocation?: PlatformLocation,
  ) {
    if (ObjectUtil.hasValue(_elRef)) {
      this._scrnId = this._elRef?.nativeElement.tagName.toUpperCase();
    }
  }

  get scrnId() {
    return this._scrnId;
  }

  set scrnId(value: string) {
    this._scrnId = value;
  }

  ngOnDestroy() {
    if (ObjectUtil.hasValue(this.sub)) {
      this.sub?.unsubscribe();
    }
  }

  /**
  * 목록 이동
  */
  public _click_List() {
    window.history.back();
    // if(this._router && this._route){
    //   const currUrl = this._router.url;
    //   this._router.navigate([currUrl.split('/d/')[0]], { relativeTo: this._route });
    // }
  }



  public _exportFormatItem(args: wjcGridXlsx.XlsxFormatItemEventArgs) {
    var p = args.panel,
      row = args.row,
      col = args.col,
      xlsxCell = args.xlsxCell,
      cell: HTMLElement;

    if (p.cellType === wjcGrid.CellType.Cell && xlsxCell.style) {
      if (p.columns[col].binding === 'color') {
        if (xlsxCell.value) {
          if (!xlsxCell.style.font) {
            xlsxCell.style.font = {};
          }
          xlsxCell.style.font.color = (<string>xlsxCell.value).toLowerCase();
        }
      } else if (p.columns[col].binding === 'active' && p.rows[row] instanceof wjcGrid.GroupRow) {
        cell = args.getFormattedCell();
        if (cell.textContent) {
          xlsxCell.value = cell.textContent.trim();
          xlsxCell.style.hAlign = wjcXlsx.HAlign.Left;
        }
      }
    }
  }

  public _exportFormatItemTitle(args: wjcGridXlsx.XlsxFormatItemEventArgs, title: string) {
    const p = args.panel,
      row = args.row,
      col = args.col,
      xlsxCell = args.xlsxCell;
    // 첫 번째 행에서 타이틀을 병합하여 표시
    if (row === 0) {
      if (col === 0) {  // 첫 번째 열에만 타이틀을 설정
        xlsxCell.value = title;  // 타이틀 텍스트
        xlsxCell.style = {
          font: { bold: true, size: 14 },  // 스타일 설정
          hAlign: wjcXlsx.HAlign.Center,
          vAlign: wjcXlsx.VAlign.Center,
        };
        // 첫 번째 행에서 나머지 칼럼들은 빈값으로 처리
        if (col > 0) {
          xlsxCell.value = null;  // 나머지 열은 빈 값 처리
        }
      }
    }

    // 두 번째 행부터는 기존의 컬럼 헤더를 표시
    if (row === 1) {
      xlsxCell.value = p.columns[col].header;  // 칼럼 헤더 값 설정
      xlsxCell.style = {
        font: { bold: true, size: 12 },  // 헤더 스타일
        hAlign: wjcXlsx.HAlign.Center,
        vAlign: wjcXlsx.VAlign.Center,
      };
    }

    // 나머지 데이터 행 처리
    if (p.cellType === wjcGrid.CellType.Cell && xlsxCell.style) {
      if (p.columns[col].binding === 'color') {
        if (xlsxCell.value) {
          if (!xlsxCell.style.font) {
            xlsxCell.style.font = {};
          }
          xlsxCell.style.font.color = (<string>xlsxCell.value).toLowerCase();
        }
      } else if (p.columns[col].binding === 'active' && p.rows[row] instanceof wjcGrid.GroupRow) {
        let cell = args.getFormattedCell();
        if (cell.textContent) {
          xlsxCell.value = cell.textContent.trim();
          xlsxCell.style.hAlign = wjcXlsx.HAlign.Left;
        }
      }
    }
  }



  public exportExcelTitle(flexGrid: CmmWjFlexGridComponent, name: string, title: string) {
    wjcGridXlsx.FlexGridXlsxConverter.saveAsync(flexGrid,
      {
        includeColumnHeaders: true,
        includeStyles: true,
        formatItem: (args: wjcGridXlsx.XlsxFormatItemEventArgs) => {
          this._exportFormatItemTitle(args, title);  // 타이틀을 전달
          // formatItem: true ? this._exportFormatItem || undefined : null
        }
      },
      name + '.xlsx');
  }

  public exportExcel(flexGrid: CmmWjFlexGridComponent, name: string, prvcYn?: string, rentlOffCd?: string, searchDate?: string) {
    const deltVo = new PrintHistoryVo();
    const Pname = localStorage.getItem('printuserNm');
    let now = new Date();
    let currentTime = now.toLocaleString();
    deltVo.printNm = name;
    deltVo.prvcYn = prvcYn ?? '';
    deltVo.printTypeCd = "PRT001";
    deltVo.frstRgsrDttm = now.toISOString();
    this.CmmPrintHistoryService.insertPrintHis(deltVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        let book = wjcGridXlsx.FlexGridXlsxConverter.saveAsync(flexGrid, {
          includeColumnHeaders: true,
          includeStyles: true,
          formatItem: this._exportFormatItem
        });

        let sheet = book.sheets[0];

        let titleRow = new wjcXlsx.WorkbookRow();
        titleRow.cells.push(new wjcXlsx.WorkbookCell());
        titleRow.cells[0].value = rentlOffCd ? `${name} (${rentlOffCd})` : name;

        let visibleColumns = flexGrid.columns.filter(col => col.visible);
        titleRow.cells[0].colSpan = flexGrid.columns.length;

        titleRow.cells[0].style = new wjcXlsx.WorkbookStyle();
        titleRow.cells[0].style.hAlign = wjcXlsx.HAlign.Center;
        titleRow.cells[0].style.font = new wjcXlsx.WorkbookFont();
        titleRow.cells[0].style.font.size = 36;
        titleRow.cells[0].style.font.bold = true;
        sheet.rows.splice(0, 0, titleRow);

        if (searchDate) {
          let dateRow = new wjcXlsx.WorkbookRow();

          let totalVisibleCols = visibleColumns.length;

          for (let i = 0; i < flexGrid.columns.length; i++) {
            dateRow.cells.push(new wjcXlsx.WorkbookCell());
          }

          let firstVisibleIndex = flexGrid.columns.findIndex(col => col.visible);
          if (firstVisibleIndex === -1) firstVisibleIndex = 0;

          let lastVisibleIndex = flexGrid.columns.length - 1;
          while (lastVisibleIndex >= 0 && !flexGrid.columns[lastVisibleIndex].visible) {
            lastVisibleIndex--;
          }
          if (lastVisibleIndex === -1) lastVisibleIndex = totalVisibleCols - 1;

          dateRow.cells[firstVisibleIndex].value = `조회날짜 : ${searchDate}`;
          dateRow.cells[firstVisibleIndex].style = new wjcXlsx.WorkbookStyle();
          dateRow.cells[firstVisibleIndex].style.hAlign = wjcXlsx.HAlign.Left;
          dateRow.cells[firstVisibleIndex].style.font = new wjcXlsx.WorkbookFont();
          dateRow.cells[firstVisibleIndex].style.font.size = 18;
          dateRow.cells[firstVisibleIndex].style.font.bold = false;

          dateRow.cells[lastVisibleIndex].value = `출력일자 : ${currentTime} 출력자 : ${Pname}`;
          dateRow.cells[lastVisibleIndex].style = new wjcXlsx.WorkbookStyle();
          dateRow.cells[lastVisibleIndex].style.hAlign = wjcXlsx.HAlign.Right;
          dateRow.cells[lastVisibleIndex].style.font = new wjcXlsx.WorkbookFont();
          dateRow.cells[lastVisibleIndex].style.font.size = 18;
          dateRow.cells[lastVisibleIndex].style.font.bold = false;

          sheet.rows.splice(1, 0, dateRow);
        } else {
          let dateRow = new wjcXlsx.WorkbookRow();
          let totalVisibleCols = visibleColumns.length;

          for (let i = 0; i < flexGrid.columns.length; i++) {
            dateRow.cells.push(new wjcXlsx.WorkbookCell());
          }

          let lastVisibleIndex = flexGrid.columns.length - 1;
          while (lastVisibleIndex >= 0 && !flexGrid.columns[lastVisibleIndex].visible) {
            lastVisibleIndex--;
          }
          if (lastVisibleIndex === -1) lastVisibleIndex = totalVisibleCols - 1;

          dateRow.cells[lastVisibleIndex].value = `출력일자 : ${currentTime} 출력자 : ${Pname}`;
          dateRow.cells[lastVisibleIndex].style = new wjcXlsx.WorkbookStyle();
          dateRow.cells[lastVisibleIndex].style.hAlign = wjcXlsx.HAlign.Right;
          dateRow.cells[lastVisibleIndex].style.font = new wjcXlsx.WorkbookFont();
          dateRow.cells[lastVisibleIndex].style.font.size = 18;
          dateRow.cells[lastVisibleIndex].style.font.bold = false;

          sheet.rows.splice(1, 0, dateRow);
        }

        book.saveAsync(name + '.xlsx');
      }
    });
  }


  public exportPdf(flexGrid: CmmWjFlexGridComponent, name: string, prvcYn?: string) {
    const deltVo = new PrintHistoryVo();
    const Pname = localStorage.getItem('printuserNm');
    let now = new Date();
    let currentDate = now.toLocaleString();
    deltVo.printNm = name;
    deltVo.prvcYn = prvcYn ?? '';
    deltVo.printTypeCd = "PRT002";
    deltVo.frstRgsrDttm = now.toISOString();
    this.CmmPrintHistoryService.insertPrintHis(deltVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        gridPdf.FlexGridPdfConverter.export(flexGrid, name + '.pdf', {
          // maxPages: 10,
          exportMode: gridPdf.ExportMode.All,
          scaleMode: gridPdf.ScaleMode.PageWidth,

          embeddedFonts: [
            {
              source: "/amr/angular/assets/font/malgun.ttf",
              name: "malgun",
              style: "normal",
              weight: "normal",
              sansSerif: true
            }
          ],
          documentOptions: {
            pageSettings: {
              layout: wjcPdf.PdfPageOrientation.Landscape,
              size: wjcPdf.PdfPageSize.A4,
            },
            header: {
              declarative: {
                text: `${name}`, 
                font: new wjcPdf.PdfFont("malgun", 16, "normal"),
              }
            },
            footer: {
              declarative: {
                text: `출력일시: ${currentDate} 출력자 : ${Pname}` + '\t\t<&[Page]/&[Pages]>',
                font: new wjcPdf.PdfFont("malgun", 10, "normal"),
              }
            }
          },
          styles: {
            cellStyle: {
              backgroundColor: '#ffffff',
              borderColor: '#c6c6c6',
              font: {
                family: "malgun"
              }
            },
            altCellStyle: {
              backgroundColor: '#f9f9f9'
            },
            groupCellStyle: {
              backgroundColor: '#dddddd'
            },
            headerCellStyle: {
              backgroundColor: '#eaeaea'
            }
          }
        });
      }
    });
  }

  // public blured_longgrpTel(longgrpTel: any) {
  //   longgrpTel = PipeUtil.phone(longgrpTel, 'normal');
  // }
  // public blured_longgrpBizNo(longgrpBizNo: any) {
  //   longgrpBizNo = PipeUtil.BusinessNumber(longgrpBizNo);
  // }
}
