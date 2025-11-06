import { AfterViewInit, Component, ElementRef, Injectable, OnInit } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

// PDF
import * as wjcGridPdf from '@grapecity/wijmo.grid.pdf';
import * as wjcPdf from '@grapecity/wijmo.pdf';

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService } from 'cmm-lib';
import { ColumnGroupProvider } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { WijmoSampleService, Employee } from '../../services/wijmo-sample.service';

@Injectable()
export class SmpGrid010ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM063, COM072, COM076');
    // COM072 : 01, 02, 03, 09
    // COM063 : 100, 200, 300, 400, 500
    // COM076 : 01, 02, 03
  }
}

@Component({
  selector: 'smp-grid010',
  templateUrl: './smp-grid010.component.html',
  styleUrls: ['./smp-grid010.component.css']
})
export class SmpGrid010Component extends CmmBase implements OnInit, AfterViewInit {
  /** 페이지 헤더 */
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  /** Form Util */
  private formUtil: FormUtil;
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public popupRef?: BsModalRef;

  public pdfFileId = '';

  
  /**
   * 서비스는 생성자에서 선언한다.(singletone)
   */
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private wijmoSampleService: WijmoSampleService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'PDF Export';
    this.pageHeader.scrnId = this.scrnId;
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){

  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'ID',      binding: 'id',      width: 80, align: 'center'},
      {header: 'COUNTRY', binding: 'country', width: '*', align: 'left'},
      {header: 'DATE',    binding: 'date',    width: '*', align: 'right'},
      {header: 'AMOUNT',  binding: 'amount',  width: '*', align: 'right'},
      {header: 'ACTIVE',  binding: 'active',  width: '*', align: 'center'}
    ];
    const grid = new ColumnGroupProvider(flexGrid, gridLayout);
  }

  /**
   * GridList PDF 출력
   */
  public exportPDF_Grid(flexGrid: WjFlexGrid) {
    const gridTitle = '[ FlexGrid Title ]';
    wjcGridPdf.FlexGridPdfConverter.export(flexGrid, 'FlexGrid.pdf', {
      maxPages: 10,
      exportMode: wjcGridPdf.ExportMode.All,
      scaleMode: wjcGridPdf.ScaleMode.ActualSize,
      customCellContent: true, // Grid출력시 설정된 itemFormatter 적용 여부
      documentOptions: {
        pageSettings: {
          layout: wjcPdf.PdfPageOrientation.Portrait,
          size: wjcPdf.PdfPageSize.A4
        },
        header: {
          declarative: {
            text: gridTitle + '\t&[Page]\\&[Pages]'
          }
        },
        footer: {
          declarative: {
            text: '\t&[Page]\\&[Pages]'
          }
        },
        info: {
          author: 'C1',
          title: 'PdfDocument sample',
          keywords: 'PDF, C1, sample',
          subject: 'PdfDocument'
        }
      },
      styles: {
        cellStyle: {
          backgroundColor: '#ffffff',
          borderColor: '#c6c6c6'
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

  /**
   * PDF Report 생성
   */
  public exportPDF_Report(flexGrid: WjFlexGrid) {
    // 문서기본 설정
    const pdfTitle = '[ PDF Document Title ]';
    const doc = new wjcPdf.PdfDocument({
      header: {
        declarative: {
          // text: 'Expense Report\t&[Page]\\&[Pages]',
          text: '\t' + pdfTitle + '\t&[Page]\\&[Pages]',
          font: new wjcPdf.PdfFont('times', 12),
          brush: '#bfc1c2'
        }
      },
      lineGap: 2,
      pageSettings: {
        margins: {
          left: 36,
          right: 36,
          top: 36,
          bottom: 36
        }
      },
      ended: (sender, args: wjcPdf.PdfDocumentEndedEventArgs) => {
        wjcPdf.saveBlob(args.blob, 'FlexGrid.pdf');
      }
    });

    const employees = this.wijmoSampleService.getEmployees(); // 목록데이터 조회
    for (let i = 0; i < employees.length; i++) {
      this._drawEmployee(doc, employees[i]); // 건별 페이지 생성

      if (i < employees.length - 1) { // 최종건이 아닌 경우
        doc.addPage(); // 다음 페이지 추가
      }
    }

    doc.end(); // 문서서종료
  }

  /**
   * PDF Report Draw (상세리스트 포함)
   */
  private _drawEmployee(doc: wjcPdf.PdfDocument, employee: Employee) {
    const expenses = employee.Expenses.sort((a, b) => a.Date.getTime() - b.Date.getTime()); // 날짜별 정렬
    const minDate = expenses[0].Date;
    const maxDate = expenses[expenses.length - 1].Date;
    const columns = [ // Detail 목록 설정
        { header: 'Date',         binding: 'Date', width: 105 },
        { header: 'Description',  binding: 'Description', format: 'c', width: 105 },
        { header: 'Hotel',        binding: 'Hotel', format: 'c', width: 105 },
        { header: 'Transport',    binding: 'Transport', format: 'c', width: 105 },
        { header: 'Meal',         binding: 'Meal', format: 'c', width: 105 },
        { header: 'Fuel',         binding: 'Fuel', format: 'c', width: 105 },
        { header: 'Misc',         binding: 'Misc', format: 'c', width: 105 },
        { header: 'Total',        binding: 'Total', format: 'c', width: 105 }
      ];
    const bold = new wjcPdf.PdfFont('times', 10, 'normal', 'bold'); // 글씨체
    const thinPen = new wjcPdf.PdfPen('#000000', 0.5); // 기본선
    const dashPen = new wjcPdf.PdfPen('#000000', 0.5, new wjcPdf.PdfDashPattern(2, 2)); // 점선
    const grandTotal = this._summarizeColumn(expenses, 'Total'); // 비용합계

    // * setup FlexGrid *
    const grid = new wjcGrid.FlexGrid('#grid'); // 헤더및 목록
    const footer = new wjcGrid.FlexGrid('#footer'); // 그리드 하단 합계
    try {
      grid.initialize({
        autoGenerateColumns: false,
        allowMerging: wjcGrid.AllowMerging.All,
        columns: columns,
        headersVisibility: wjcGrid.HeadersVisibility.Column,
        itemsSource: expenses
      });

      footer.initialize({
        allowMerging: wjcGrid.AllowMerging.All,
        autoGenerateColumns: false,
        headersVisibility: wjcGrid.HeadersVisibility.None,
        columns: columns,
        itemsSource: [{
          Date: null,
          Decsription: null,
          Hotel: this._summarizeColumn(expenses, 'Hotel'),
          Transport: this._summarizeColumn(expenses, 'Transport'),
          Meal: this._summarizeColumn(expenses, 'Meal'),
          // ParkingRate: this._summarizeColumn(expenses, 'ParkingRate'),
          Fuel: this._summarizeColumn(expenses, 'Fuel'),
          Misc: this._summarizeColumn(expenses, 'Misc'),
          Total: grandTotal,
        }]
      });

      footer.cells.setCellData(0, 'Date', 'Total', false);
      footer.cells.setCellData(0, 'Description', 'Total', false);
      footer.cells.rows[0].allowMerging = true;

      doc.paths.rect(0, 0, doc.width, doc.height).stroke(thinPen);
      // doc.paths.rect(20, 20, doc.width-40, doc.height-40).stroke(dashPen);
      // doc.paths.rect(0, 0, 50, 20).stroke(thinPen);

      // * draw captions *
      doc.drawText('Purpose: ', 5, 5, { font: bold, continued: true });
      doc.drawText(employee.Purpose);

      doc.drawText('From: ', 380, 5, { font: bold, continued: true });
      doc.drawText(wjcCore.changeType(minDate, wjcCore.DataType.String, 'd'));

      doc.drawText('To: ', 470, 5, { font: bold, continued: true });
      doc.drawText(wjcCore.changeType(maxDate, wjcCore.DataType.String, 'd'));

      doc.moveDown(2);

      let y = doc.y;
      doc.drawText('Name: ', 20, y, { font: bold, continued: true });
      doc.drawText(employee.Name);

      doc.drawText('Position: ', 190, y, { font: bold, continued: true });
      doc.drawText(employee.Position);

      doc.drawText('SSN: ', 360, y, { font: bold, continued: true });
      doc.drawText(employee.SSN);

      y = doc.y;
      doc.drawText('Department: ', 20, y, { font: bold, continued: true });
      doc.drawText(employee.Department);

      doc.drawText('Manager: ', 190, y, { font: bold, continued: true });
      doc.drawText(employee.Manager);

      doc.drawText('Employee ID: ', 360, y, { font: bold, continued: true });
      doc.drawText(employee.Id);

      doc.moveDown(2);

      // * draw FlexGrid *
      wjcGridPdf.FlexGridPdfConverter.draw(grid, doc, doc.width, undefined, {
        styles: {
          cellStyle: {
            backgroundColor: '#ffffff',
            borderColor: '#c6c6c6'
          },
          altCellStyle: {
            backgroundColor: '#f9f9f9'
          },
          groupCellStyle: {
            font: <any>{ weight: 'bold' },
            backgroundColor: '#dddddd'
          },
          headerCellStyle: {
            backgroundColor: '#eaeaea'
          }
        }
      });

      wjcGridPdf.FlexGridPdfConverter.draw(footer, doc, doc.width, undefined, {
        styles: {
          cellStyle: {
            font: <any>{ weight: 'bold' },
            backgroundColor: '#dddddd',
            borderColor: '#c6c6c6'
          }
        }
      });

      doc.moveDown(2);

      // * draw captions *
      doc.drawText('Subtotal: ', 400, doc.y, { font: bold, continued: true });
      doc.drawText(wjcCore.changeType(grandTotal - employee.Advance, wjcCore.DataType.String, 'c'));

      doc.drawText('Cash Advance: ', 400, doc.y, { font: bold, continued: true });
      doc.drawText(wjcCore.changeType(employee.Advance, wjcCore.DataType.String, 'c'));

      doc.drawText('Total: ', 400, doc.y, { font: bold, continued: true });
      doc.drawText(wjcCore.changeType(grandTotal, wjcCore.DataType.String, 'c'));
      doc.moveDown(2);

      this._checkLineAvailable(doc);

      y = doc.y;
      let sz = doc.drawText('Employee signature: ', 0, y);
      doc.paths.moveTo(sz.size.width, doc.y).lineTo(sz.size.width + 150, doc.y).stroke(thinPen);
      sz = doc.drawText('Date: ', 300, y);
      doc.paths.moveTo(300 + sz.size.width + 5, doc.y).lineTo(300 + sz.size.width + 100, doc.y).stroke(thinPen);
      doc.moveDown();

      this._checkLineAvailable(doc);

      y = doc.y;
      sz = doc.drawText('Approved by: ', 0, y);
      doc.paths.moveTo(sz.size.width, doc.y).lineTo(sz.size.width + 150, doc.y).stroke(thinPen);
      sz = doc.drawText('Date: ', 300, y);
      doc.paths.moveTo(300 + sz.size.width, doc.y).lineTo(300 + sz.size.width + 100, doc.y).stroke(thinPen);
    }
    finally {
      if (grid) {
        grid.dispose();
      }

      if (footer) {
        footer.dispose();
      }
    }
  }

  /**
   * PDF Report 생성시 페이지 사이츠 초과여부 체크
   */
  private _checkLineAvailable(doc: wjcPdf.PdfDocument) {
    if (doc.height - doc.y < doc.lineHeight() + doc.lineGap) {
      doc.addPage();
    }
  }

  /**
   * Summary 계산
   */
  private _summarizeColumn(data: any[], name: string) {
    let sum = 0;
    data.forEach((item) => {
      sum += item[name];
    });
    return sum;
  }

  /**
   * GridList 조회
   */
  public click_Search(){
    const itemSource = this.wijmoSampleService.getData(300);
    this.gridList = new wjcCore.CollectionView(itemSource); // 조회결과 Grid세팅
  }
}
