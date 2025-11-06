export class PaginationInfoVo {
    public currentPageNo: number;
    public recordCountPerPage: number;
    public pageSize: number;
    public totalRecordCount: number; // 전체 데이터 수
    public totalPageCount: number; // 전체 페이지 수
    public firstPageNoOnPageList: number;
    public lastPageNoOnPageList: number;
    public firstRecordIndex: number;
    public lastRecordIndex: number;

    constructor(){
      this.currentPageNo = 1;
      this.recordCountPerPage = 10;
      this.pageSize = 10;
      this.totalRecordCount = 0;
      this.totalPageCount = 1;
      this.firstPageNoOnPageList = 1;
      this.lastPageNoOnPageList = 0;
      this.firstRecordIndex = 0;
      this.lastRecordIndex = 0;
    }
  }
