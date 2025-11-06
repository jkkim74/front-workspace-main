import { Component, OnInit, Input, AfterViewInit } from '@angular/core';
import { StringUtil } from '../../utils/StringUtil';
import { AvailbleBSPositions } from 'ngx-bootstrap/positioning';

@Component({
  selector: 'cmm-button',
  templateUrl: './cmm-button.component.html',
  styleUrls: ['./cmm-button.component.css']
})
export class CmmButtonComponent implements OnInit, AfterViewInit {

  @Input() public label = '';
  // DEFAULT(회색), PRIMARY(남색), INFO(파랑), SUCCESS(초록), WARN(주황), DANGER(빨강)
  // NEW(신규), RGSR(등록), ATR(수정), DEL(삭제), SAVE(저장)
  // INT(초기화), INQT(조회), ROW_ADD(행추가), ROW_DEL(행삭제), XLS(엑셀)
  @Input() public type = 'DEFAULT';
  
  @Input() public size = ''; // SM, XS
  @Input() public width = 'inherit';
  @Input() public disabled:boolean = false;
  @Input() public tip = ''; // tooltip
  @Input() public tipPlace: AvailbleBSPositions = 'top'; // tooltip location
  @Input() customClass: string = ''; // 추가

  constructor() { }

  ngOnInit(): void {
    if(this.type === 'HIST'){
      this.size = 'SM';
      this.tip = 'L_HIST';
    }else if(StringUtil.splitEqual('GRID, ROW_ADD, ROW_DEL, ARROW_RIGHT, ARROW_LEFT, ARROW_UP, ARROW_DOWN, MAP', this.type)){
      this.size = 'SM';
    }

  }

  ngAfterViewInit(): void {
    
  }

  public checkType(...value){
    if(value.includes(this.type)){
      return true;
    }else{
      return false;
    }
  }

}