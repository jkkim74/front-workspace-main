import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';

import { ObjectUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { CmmWjFlexGridComponent } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';


@Component({
  selector: 'smp-export-grid',
  templateUrl: './smp-export-grid.component.html',
  styleUrls: ['./smp-export-grid.component.css']
})
export class SmpExportGridComponent implements OnInit, AfterViewInit {
  
  @Input() public searchVo: CmmCodeVo = new CmmCodeVo(); // Vo관련 주석표준은 CmmCodeVo를 확인하세요.
  @Output() public selectList: EventEmitter<any> = new EventEmitter();
  @Output() public selectGrid: EventEmitter<any> = new EventEmitter();

  private formUtil: FormUtil;
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild('paging') private paging!: CmmPagingComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
  ) { 
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.comp_Reset();
    });
  }

  public comp_Reset(){
    this.gridList = new wjcCore.CollectionView<any>([]); // 목록 비우기
    this.paging.init();
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: CmmWjFlexGridComponent){
    const gridLayout = [
      {header: 'L_COMN_CD_ID',    binding: 'comnCd',       width: '*', minWidth: 100, align: 'center'},
      {header: 'L_COMN_CD_NM',    binding: 'comnCdNm',     width: '*'},
      {header: 'L_COMN_CD_DESC',  binding: 'cdDesc',       width: '2*'},
      {header: 'L_BSOP_CLSF_CD',  binding: 'bsopClsfCd',   width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')},
      {header: 'L_UPR_COMN_CD',   binding: 'uprComnCd',    width: '*', align: 'center'},
      {header: 'L_XTRN_OFR_YN',   binding: 'xtrnOfrYn',    width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      {header: '*L_USE_YN!(%)',   binding: 'useYn',        width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
      {header: 'L_REGST',         binding: 'frstRegstId',  width: '*', align: 'center'},
      {header: 'L_RGSR_DT',       binding: 'frstRgsrDttm', width: '*', align: 'center'}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * cmmCodeService.selectListCode
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.gridList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
        this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
      }else{
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
      this.selectList.emit();
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo); // 페이지정보 SearchVo에 세팅
    if(pagingInfo.totalRecordCount > 0){ // 기존 조회건이 있는 경우
      this.cmmCodeService_selectListCode(this.searchVo.pageIndex); // 목록 재조회
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(event: wjcGrid.CellRangeEventArgs){
    if(event.row >= 0){
      const detlVo = ObjectUtil.copy(this.gridList.currentItem);
      this.selectGrid.emit(detlVo);
    }
  }

}
