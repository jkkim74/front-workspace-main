import { ObjectUtil } from '../utils/ObjectUtil';

export class DefaultVo {
  public searchCondition: string;
  public searchKeyword: string;
  public searchKeywordFrom: string;
  public searchKeywordTo: string;
  public langCd: string;

  private _pageIndex: number;
  public pageUnit: number;
  public pageSize: number;
  public firstIndex: number;
  public lastIndex: number;
  public recordCountPerPage: number;
  public orderColumns: Array<string>;
  public totCnt: number;
  public rnum: number;

  constructor(){
    this.searchCondition = '';
    this.searchKeyword = '';
    this.searchKeywordFrom = '';
    this.searchKeywordTo = '';
    this.langCd = '';

    this._pageIndex = 0;
    this.pageUnit = 10;
    this.pageSize = 10;
    this.firstIndex = 0;
    this.lastIndex = 0;
    this.recordCountPerPage = 10;
    this.orderColumns = [];
    this.totCnt = 0;
    this.rnum = 0;
  }

  set pageIndex(v: any) {
    this._pageIndex = v;
    this.firstIndex = this.pageIndex*this.recordCountPerPage;
  }

  get pageIndex() {
    return this._pageIndex;
  }

  public toJson() {
    return JSON.stringify(this);
  }
}
