import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { ArrayUtil, CmmBase, CmmCodeService, CmmFileService, CmmLocaleService, CmmPagingComponent, CmmWjFlexGridComponent, ColumnProvider, FormUtil, ObjectUtil, PageHeaderVo, PaginationInfoVo, PipeUtil, StringUtil, WijmoUtil } from 'cmm-lib';
import { PotSymtMemberVo } from '../model/pot-symt-member-vo';
import * as wjGridFilter from '@grapecity/wijmo.grid.filter';
import { LoginUserInfoVo } from '../../../../cmm/model/login-user-info-vo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo'; import { closest, contains, createElement, getElement, hasClass, hidePopup, removeChild, showPopup } from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { ListBox } from '@grapecity/wijmo.input';
import { FlexGrid, FormatItemEventArgs } from '@grapecity/wijmo.grid';
import HitTestInfo from '@grapecity/wijmo.grid';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { PotSymtMemberService } from '../service/pot-symt-member.service';
import { PlatformLocation } from '@angular/common';

@Injectable()
export class SymtMemberMgrResolveService {
  constructor(
    private comCodeService?: CmmCodeService    
  ) { }
  // COM_0027 성별코드 // COM_0016 여부 
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return  Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065, POT_0070')
    ]);
  }
}

@Component({
  selector: 'symt-member-mgr',
  templateUrl: './symt-member-mgr.component.html',
  styleUrls: ['./symt-member-mgr.component.css']
})
export class SymtMemberMgrComponent extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: PotSymtMemberVo = new PotSymtMemberVo();
  public searchVoBefore: PotSymtMemberVo = new PotSymtMemberVo();
  public searchForm: FormGroup;
  public loginUserInfoVo: LoginUserInfoVo;
  public gridList: wjcCore.CollectionView;
  public isBack = true;
  public isScroll = true;
  public snum = 0;

  gridFilter: wjGridFilter.FlexGridFilter;

  private _isDragEnabled: boolean = false;
  private _dragSrc: HTMLElement = null;
  private _dragDst: HTMLElement = null;
  public detlVo: PotSymtMemberVo = new PotSymtMemberVo();

  @ViewChild('flexGrid') private flexGrid: CmmWjFlexGridComponent;
  @ViewChild('columnPicker', { static: true }) columnPicker: ListBox;
  @ViewChild('paging') private paging: CmmPagingComponent;
  
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmLoginService: CmmLoginService,
    private cmmFileService: CmmFileService,
    private router: Router,
    private route: ActivatedRoute,
    private potSymtMemberService: PotSymtMemberService,
    private PlatformLocation: PlatformLocation,
    private cdr: ChangeDetectorRef,
    private cmmCodeService: CmmCodeService,
    public  elRef: ElementRef
  ) {
    super(elRef);
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'T_USER_LIST'; // 회원목록 저번에 등록했음. 이것도 없으면 등록해야 함.
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.click_Reset();
    });
  }
  
  /**
   *그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: this.localeService.translate('L_ID'),          binding: 'userId',     width: 100,  align: 'center'},
      {header: this.localeService.translate('L_USER_NM'), binding: 'userNm', width: 100, align: 'center'},
      {header: this.localeService.translate('L_TLPH_NO'),        binding: 'phoneNumber',    width: 150, align: 'center', allowSorting: false},
      {header: this.localeService.translate('L_MOBL_NO'),   binding: 'mobileNumber',  width: 150, align: 'center', allowSorting: false},
      {header: this.localeService.translate('L_GNDR'),    binding: 'gndrCdDis',   width: 80,  align: 'center' },
      {header: this.localeService.translate('L_YR_BRTH'),    binding: 'brthYmd',   width: 100, align: 'center' },
      {header: this.localeService.translate('L_RTL_OFFC'),    binding: 'rentlOffCdDis',   width: 120, align: 'center' },
      {header: this.localeService.translate('L_LEAV_YN'),    binding: 'widrwYnDis',   width: 80, align: 'center' },
      {header: this.localeService.translate('L_MEMO'), binding: 'userDesc', width: '*',   align: 'left' }
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
    this.gridFilter = new wjGridFilter.FlexGridFilter(this.flexGrid);

    this.gridFilter.filterChanged.addHandler(() => {
      this.onSaveStateClick();
    });

    this.gridFilter.filterApplied.addHandler(() => {
      this.gridFilter.grid.columns.forEach(col => {
        const colFilter = this.gridFilter.getColumnFilter(col);
        if (colFilter?.valueFilter) {
          colFilter.valueFilter.maxValues = 1000;
        }
      });
    });

    

    flexGrid.itemFormatter = this.flexGrid_itemFormatter;
    if (this.flexGrid) {
      console.log("visible");
      this.columnPicker.itemsSource = this.flexGrid.columns;
      this.columnPicker.checkedMemberPath = 'visible';
      this.columnPicker.displayMemberPath = 'header';
      this.columnPicker.lostFocus.addHandler(() => {
        hidePopup(this.columnPicker.hostElement);
      });
      this.columnPicker.formatItem.addHandler((s, e) => {
        this._enableDragItem(e.item, this._isDragEnabled);
      });
    }

    if (this.flexGrid) {
      this.flexGrid.formatItem.addHandler((s: FlexGrid, e: FormatItemEventArgs) => {
        if (e.panel == s.topLeftCells) {
          e.cell.innerHTML = '<span class="column-picker-icon fa fa-gear"></span>';
        }
      });

      // show the column picker when the user clicks the top-left cell
      let ref = this.flexGrid.hostElement.querySelector('.wj-topleft');
      ref.addEventListener('mousedown', (e) => {
        if (hasClass(<Element>e.target, 'column-picker-icon')) {
          let host = this.columnPicker.hostElement;
          // console.log(this.columnPicker);
          // this.columnPicker._items.forEach(element => {
          //   element._hdr = this.localeService.translate(element._hdr);
          //   console.log(element);
          // });
          if (!host.offsetHeight) {
            showPopup(host, ref, false, true, false);
            this.columnPicker.focus();
          } else {
            hidePopup(host, true, true);
            this.flexGrid.focus();
          }
          e.preventDefault();
          this.onSaveStateClick();
        }
      });

      // work around Safari/IOS bug (TFS 321525, 361500, 402670)
      // https://developer.mozilla.org/en-US/docs/Web/Events/click#Safari_Mobile
      // window.addEventListener('touchstart', (e) => {
      //   let host = this.columnPicker.hostElement;
      //   if (!contains(host, e.target) && !closest(e.target, '.wj-flexgrid')) {
      //       hidePopup(host, true, true);
      //   }
      // });
    }
  }

  private flexGrid_itemFormatter(p: wjcGrid.GridPanel, r: number, c: number, cell: HTMLElement) {
    if(p.cellType === wjcGrid.CellType.Cell){ // regular cells
      const cellValue = p.getCellData(r, c, false);
      const binding = p.columns[c].binding;
      var formatValue = p.getCellData(r, c, true);
      const rowData = p.rows[r].dataItem;
      let html = '';

      switch (binding){
        case 'phoneNumber' :
          formatValue = rowData.phNoFst + '-' +rowData.phNoMdl + '-'  + rowData.phNoLst;
          if(formatValue==='--') formatValue='';
          break;
        case 'mobileNumber' :
          formatValue = rowData.celPhFst + '-' +rowData.celPhMdl + '-'  + rowData.celPhLst;
          if(formatValue==='--') formatValue='';
          break;
        default :
          break;
      }

      html = '<div>' + formatValue + '</div>';
      if (cell.innerHTML !== html) {
        cell.innerHTML = html;
      }
    }
  }

  /**
   * 조회영역 초기화
   */
  public click_Reset(){
    if (this.isBack && StringUtil.isNotEmpty(this.PlatformLocation.getState()["searchVo"])) {
      this.searchVo = this.PlatformLocation.getState()["searchVo"]
      const rawSearchVo = this.PlatformLocation.getState()["searchVo"];

      try {
        if (typeof rawSearchVo === 'string') {
          this.searchVo = JSON.parse(rawSearchVo);
        } else if (typeof rawSearchVo === 'object' && rawSearchVo !== null) {
          this.searchVo = rawSearchVo;
        } else {
          this.searchVo = new PotSymtMemberVo; // 혹시나 이상한 값이 들어올 경우 기본값 처리
        }
      } catch (err) {
        console.error('searchVo 파싱 오류:', err);
        this.searchVo = new PotSymtMemberVo; // 파싱 실패 시 기본값 처리
      }
      this.isBack = false;
    } else {
      this.gridFilter.clear();
      this.searchVo = new PotSymtMemberVo();
    }

    this.searchVo = new PotSymtMemberVo();
    this.searchVo.widrwYn = "N";
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.paging.init();
    this.click_Search();
  }

  /**
   * 목록 조회
   */
  public click_Search() {
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true') {
      this.selectList(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  private selectList(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVoBefore = JSON.parse(JSON.stringify(this.searchVo));
    this.potSymtMemberService.selectMemberList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.gridList = new wjcCore.CollectionView(res.resultList);
        this.paging.pagingInfo.totalRecordCount = res.resultList.length;
        
        setTimeout(() => {
          try {
            for (let index = 0; index < res.resultList.length; index++) {
              const element = res.resultList[index];
              element.gndrCdDis = this.cmmCodeService.getCode("COM_0027", element.gndrCd);
              element.rentlOffCdDis = this.cmmCodeService.getCode("POT_0070", element.rentlOffCd);
              element.widrwYnDis = this.cmmCodeService.getCode("COM_0016", element.widrwYn);
            }
          } catch (error) {

          }
        })

        if (this.isScroll && StringUtil.isNotEmpty(this.PlatformLocation.getState()["rnum"])) {
          console.log(this.PlatformLocation.getState()["rnum"]);
          setTimeout(() => {
            try {
              for (let index = 0; index < res.resultList.length; index++) {
                const element = res.resultList[index];
                if (element.userId == this.PlatformLocation.getState()["rnum"]) {
                  this.gridList.moveCurrentToPosition(index);
                }
              }
              setTimeout(() => {
                this.onRestoreClick();
              });
            } catch (error) {

            }
          }, 50);
          this.isScroll = false;
        } else {
          setTimeout(() => {
            this.onRestoreClick();
          });
        }
      } else {
        this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
        this.gridList = new wjcCore.CollectionView<any>([]);
        this.paging.init();
      }
      this.gridList.currentPosition = -1; // 목록 select 해제
    });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo){
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if(pagingInfo.totalRecordCount > 0){ 
      this.selectList(this.searchVo.pageIndex);
    }
  }

  /**
   * 그리드 선택
   */
  public event_clickGrid(e:MouseEvent) {
    const ht: wjcGrid.HitTestInfo =this.flexGrid.hitTest(e);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]='+wjcGrid.CellType[ht.cellType]);
    if(wjcGrid.CellType.Cell===ht.cellType){
      this.detlVo = ObjectUtil.copy(this.gridList.currentItem);
      let rnum = this.gridList.items[this.gridList._idx].userId;
        const userIdList = this.gridList.items.map(item => item.userId);
      this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore), rnum: rnum }, null, null);
      this.router.navigate(['../symt-member-mgr-d/d', this.detlVo.userId], { relativeTo: this.route , state: { userIdList: userIdList, searchVo: this.searchVoBefore } });
    }
  }
  
  /**
   * 신규 버튼
   */
  public click_New() {
    this.PlatformLocation.replaceState({ searchVo: JSON.stringify(this.searchVoBefore) }, null, null);
    this.router.navigate(['../symt-member-mgr-d/d/_new'], { relativeTo: this.route }); // 추후 구현
  }

  ////////////////////////////////// 그리드 레이아웃 저장 ///////////////////////////////////

  onResetStateClick() {
    window.localStorage.removeItem('symt-member-mgr-gridState');
    history.go(0);
  }

  onSaveStateClick() {
    var state = {
      columns: this.flexGrid.columnLayout,
      filterDefinition: this.gridFilter.filterDefinition,
      sortDescriptions: this.flexGrid.collectionView.sortDescriptions.map(function (sortDesc) {
        return { property: sortDesc.property, ascending: sortDesc.ascending };
      })
    }

    var mapCols = [];
    this.flexGrid.columns.forEach(col => {
      if (col.dataMap) {
        mapCols.push({
          binding: col.binding,
          valuePath: col.dataMap.selectedValuePath,
          displayPath: col.dataMap.displayMemberPath,
          mapData: col.dataMap.collectionView.items
        });
      }
    });

    state['mapCols'] = mapCols;

    localStorage['symt-member-mgr-gridState'] = JSON.stringify(state);
    // this.formUtil.toastrMessage('info', 'msg.03607', 'T_INFO');
  }


  ////////////////////////////////// 그리드 레이아웃 불러오기 ///////////////////////////////////

  onRestoreClick() {
    var json = localStorage['symt-member-mgr-gridState'];
    if (json) {
      var state = JSON.parse(json);
      //
      // restore column layout (order/width)
      this.flexGrid.columnLayout = state.columns;
      // restore filter definitions
      this.gridFilter.filterDefinition = state.filterDefinition;
      //
      // restore sort state
      var view = this.flexGrid.collectionView;
      console.log(this.flexGrid.collectionView);
      if (view) {
        view.deferUpdate(function () {
          view.sortDescriptions.clear();
          for (var i = 0; i < state.sortDescriptions.length; i++) {
            var sortDesc = state.sortDescriptions[i];
            view.sortDescriptions.push(
              new wjcCore.SortDescription(sortDesc.property, sortDesc.ascending)
            );
          }
        });

      }
      //restore dataMap
      state.mapCols.forEach(map => {
        var col = this.flexGrid.columns.getColumn(map.binding);
        if (col) {
          col.dataMap = new wjcGrid.DataMap(map.mapData, map.valuePath, map.displayPath);
        }
      });

      // let col = this.flexGrid.columns.getColumn('odrStsCd');
      // this._updateColumnMap(col);
    }
  }

  _updateColumnMap(col) {
    if (col.dataMap) {
      col.dataMap.getDisplayValues = this.getMapUpdateFunction(col.dataMap);
    }
  }

  getMapUpdateFunction(dMap) {
    let fun = (item => {
      if (!item) {
        return dMap.collectionView.items.map(item => item[dMap.selectedValuePath]);
      }

      let curDisplay = dMap.collectionView.items.filter((cml) => {
        if (cml.key < item.id) {
          return true;
        }
        return false;
      }).map(pz => pz.name);

      return curDisplay;
    });
    return fun;
  }

  ////////////////////////////////// 열 선택 시작 ///////////////////////////////////

  handleDragStart(e: DragEvent) {
    this._dragSrc = <HTMLElement>closest(e.target, '.wj-listbox-item');
    if (this._dragSrc) {
      e.dataTransfer.setData('text', this._dragSrc.innerHTML);
      e.dataTransfer.effectAllowed = 'move';
    }
  }

  handleDragOver(e: DragEvent) {
    const dragOver = <HTMLElement>closest(e.target, '.wj-listbox-item');
    if (this._dragDst && this._dragDst !== dragOver) {
      this._removeDropMarker();
    }
    if (dragOver && dragOver !== this._dragSrc) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';

      this._dragDst = dragOver;

      const src = this._getElementIndex(this._dragSrc);
      const dst = this._getElementIndex(this._dragDst);
      this._removeDropMarker();
      this._addDropMarker(dst > src);
    } else {
      this._dragDst = null;
    }
  }

  handleDrop(e: DragEvent) {
    if (this._dragSrc && this._dragDst) {
      e.preventDefault();
      const src = this._getElementIndex(this._dragSrc);
      const dst = this._getElementIndex(this._dragDst);
      this.flexGrid.columns.moveElement(src, dst);
    }
  }

  handleDragEnd(e: DragEvent) {
    this._dragSrc = null;
    this._dragDst = null;
    this._removeDropMarker();
  }

  enableDrag(e: Event) {
    const element = <HTMLInputElement>e.target;
    this._isDragEnabled = element.checked;
    const host = this.columnPicker.hostElement;
    const items = host.getElementsByClassName('wj-listbox-item');
    for (let i = 0; i < items.length; i++) {
      this._enableDragItem(items[i], this._isDragEnabled);
    }
  }

  private _enableDragItem(item: Element, enabled: boolean) {
    item.setAttribute('draggable', enabled.toString());
  }

  private _getElementIndex(element: Element): number {
    const parent = element.parentElement;
    const siblings = Array.prototype.slice.call(parent.children);
    return siblings.indexOf(element);
  }

  private _removeDropMarker() {
    removeChild(getElement('.drop-marker'));
  }

  private _addDropMarker(isAfterPos: boolean) {
    const itemsGap = 10;
    const width = 6;
    const margin = itemsGap / width;
    const height = this._dragDst.clientHeight;
    const topPos = this._dragDst.offsetTop;
    const leftPos = isAfterPos
      ? (this._dragDst.offsetLeft + this._dragDst.clientWidth + margin)
      : (this._dragDst.offsetLeft - itemsGap + margin);
    const css = `top:${topPos}px;left:${leftPos}px;height:${height}px;width:${width}px`;
    const html = `<div class="drop-marker" style="${css}">&nbsp</div>`;
    createElement(html, this.columnPicker.hostElement);
  }


  ////////////////////////////////// 열 선택 끝 ///////////////////////////////////


}
