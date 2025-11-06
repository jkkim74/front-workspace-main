import { Component, OnInit, Input } from '@angular/core';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { ObjectUtil } from 'cmm-lib';

/**
 * Wijmo Grid Dateinput
 * 이용제한시 동적으로 날짜를 할당하기위하여 제작
 * Jeong SeungJin
 */
@Component({
  selector: 'com-wijmo-dateinput-custom',
  templateUrl: './wijmo-dateinput-custom.component.html',
  styleUrls: ['./wijmo-dateinput-custom.component.css']
})
export class WijmoDateinputCustomComponent implements OnInit {

  @Input() cell: any;
  @Input() criteria: number = 0;
  @Input() change: number = 0;
  @Input() type: number = 0;
  @Input() public readOnly = false;
  public name = '';

  constructor() { }

  ngOnInit() {
    if (ObjectUtil.hasValue(this.cell)) {
      this.name = (this.cell.col.binding + (this.cell.row.index + 1)).toString();
    }
  }

  public event_changed(value: any) {
    const flexgrid: WjFlexGrid = this.cell.col.grid;
    const row = this.cell.row._idx;
    const criteria = flexgrid.getCellData(row, this.criteria, true)
    switch (this.type) {
      case 0:
        if (criteria) {
          const date = new Date(flexgrid.getCellData(row, this.cell.col._idx, true));
          switch (criteria) {
            case '1차제한':
              date.setDate(date.getDate() + 7);
              break;
            case '2차제한':
              date.setDate(date.getDate() + 30);
              break;
            case '3차제한':
              date.setDate(date.getDate() + 90);
              break;
            default:
              break;
          }

          const updateValue = this.formatDate(date);
          flexgrid.setCellData(row, this.change, updateValue);
        }
        break;
      case 1:
        if (criteria) {
          const date = flexgrid.getCellData(row, this.cell.col._idx, true);
          const day = this.getDayNameFromCustomFormat(date, 'YYYY-MM-DD')
          flexgrid.setCellData(row, this.change, day);
        }
        break;
      default:
        break;
    }
    flexgrid.invalidate();
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // 월은 0부터 시작하므로 +1
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  public getDayNameFromCustomFormat(dateString: string, format: string): string {
    const days = ['00', '01', '02', '03', '04', '05', '06'];

    // 날짜 문자열 파싱
    const [year, month, day] = dateString.split('-').map(Number);

    // Date 객체 생성 (month는 0부터 시작)
    const date = new Date(year, month - 1, day);

    return days[date.getDay()];
  }

}
