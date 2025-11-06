import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

import { PaginationInfoVo } from '../../model/PaginationInfoVo';

@Component({
  selector: 'cmm-paging3',
  templateUrl: './cmm-paging3.component.html',
  styleUrls: ['./cmm-paging3.component.css']
})
export class CmmPagingComponent3 implements OnInit {

  @Input() public pagingInfo: PaginationInfoVo = new PaginationInfoVo();
  @Input() public sizeArr:Array<number> = [10, 20, 50, 100];
  @Input() public pageSize = 10;
  /* tslint:disable */
  @Output() public onChangePagingInfo:EventEmitter<PaginationInfoVo> = new EventEmitter<PaginationInfoVo>();

  constructor() { }

  ngOnInit() {
    this.pagingInfo.pageSize = this.pageSize;
  }

  public init(): void {
    this.pagingInfo = new PaginationInfoVo();
    this.pagingInfo.currentPageNo = 1;
    this.pagingInfo.pageSize = this.pageSize;
    this.pagingInfo.recordCountPerPage = this.pageSize;
  }

  public moveToFirstPage() {
    this.pagingInfo.currentPageNo = 1;
    this.onChangePagingInfo.emit(this.pagingInfo);
  }

  public moveToPreviousPage() {
    this.pagingInfo.currentPageNo--;
    this.onChangePagingInfo.emit(this.pagingInfo);
  }

  public moveToNextPage() {
    this.pagingInfo.currentPageNo++;
    this.onChangePagingInfo.emit(this.pagingInfo);
  }

  public moveToLastPage() {
    this.pagingInfo.currentPageNo = this.pagingInfo.totalPageCount;
    this.onChangePagingInfo.emit(this.pagingInfo);
  }

  public pageSizeChange() {
    this.pagingInfo.currentPageNo = 1;
    this.pagingInfo.pageSize = this.pageSize;
    this.pagingInfo.recordCountPerPage = this.pageSize;
    this.onChangePagingInfo.emit(this.pagingInfo);
  }

}
