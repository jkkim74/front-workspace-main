import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

// FlexGrid
import * as wjcCore from '@grapecity/wijmo';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcNav from '@grapecity/wijmo.nav'; // tree view

import { PageHeaderVo } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ObjectUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Injectable()
export class SmpGrid007ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 화면 컴포넌트에서 사용될 코드목록을 정의한다.
    return this.cmmCodeService.setCodeList('COM_0016, COM_0022, COM_0036, COM_0063, CAG_0004, CAG_0005');
  }
}

@Component({
  selector: 'smp-grid007',
  templateUrl: './smp-grid007.component.html',
  styleUrls: ['./smp-grid007.component.css']
})
export class SmpGrid007Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  /** Grid List */
  public gridList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  public itemSource = [
    { cNode: '010000', pNode: '', name: 'Adriane Simione', length: '', com063: '', com022: '', com036: ''},
      { cNode: '010100', pNode: '010000', name: 'Intelligible Sky', length: '', com063: '', com022: '', com036: ''},
        { cNode: '010101', pNode: '010100', name: 'Theories', length: '2:02',         com063: 'J01', com022: 'COM', com036: '01' },
        { cNode: '010102', pNode: '010100', name: 'Giant Eyes', length: '3:29',       com063: 'J02', com022: 'CAG', com036: '02' },
        { cNode: '010103', pNode: '010100', name: 'Jovian Moons', length: '1:02',     com063: 'J03', com022: 'CLR', com036: '04' },
        { cNode: '010104', pNode: '010100', name: 'Open Minds', length: '2:41',       com063: 'J99', com022: 'COL', com036: '06' },
        { cNode: '010105', pNode: '010100', name: 'Spacetronic Eyes', length: '3:41', com063: 'J01', com022: 'COM', com036: '01' },

    { cNode: '020000', pNode: '', name: 'Amy Winehouse', length: '', com063: '', com022: '', com036: ''},
      { cNode: '020100', pNode: '020000', name: 'Back to Black', length: '', com063: '', com022: '', com036: ''},
        { cNode: '020101', pNode: '020100', name: 'Addicted', length: '1:34',               com063: 'J01', com022: 'COM', com036: '01' },
        { cNode: '020102', pNode: '020100', name: 'He Can Only Hold Her', length: '2:22',   com063: 'J02', com022: 'CAG', com036: '02' },
        { cNode: '020103', pNode: '020100', name: 'Some Unholy War', length: '2:21',        com063: 'J03', com022: 'CLR', com036: '04' },
        { cNode: '020104', pNode: '020100', name: 'Wake Up Alone', length: '3:43',          com063: 'J99', com022: 'COL', com036: '06' },
        { cNode: '020105', pNode: '020100', name: 'Tears Dry On Their Own', length: '1:25', com063: 'J01', com022: 'POT', com036: '01' },
    
    { cNode: '030000', pNode: '', name: 'Test Amy Winehouse', length: '', com063: '', com022: '', com036: ''},
      { cNode: '030100', pNode: '030000', name: 'Back to Black', length: '', com063: '', com022: '', com036: ''},
        { cNode: '030101', pNode: '030100', name: 'Addicted', length: '1:34',               com063: 'J01', com022: 'COM', com036: '01' },
        { cNode: '030102', pNode: '030100', name: 'He Can Only Hold Her', length: '2:22',   com063: 'J02', com022: 'CAG', com036: '02' },
        { cNode: '030103', pNode: '030100', name: 'Some Unholy War', length: '2:21',        com063: 'J03', com022: 'CLR', com036: '04' },
        { cNode: '030104', pNode: '030100', name: 'Wake Up Alone', length: '3:43',          com063: 'J99', com022: 'COL', com036: '06' },
        { cNode: '030105', pNode: '030100', name: 'Tears Dry On Their Own', length: '1:25', com063: 'J01', com022: 'POT', com036: '01' },

      { cNode: '030200', pNode: '030000', name: 'Test Back to Black', length: '', com063: '', com022: '', com036: ''},  
        { cNode: '030201', pNode: '030200', name: 'Addicted', length: '1:34',               com063: 'J01', com022: 'COM', com036: '01' },
        { cNode: '030202', pNode: '030200', name: 'He Can Only Hold Her', length: '2:22',   com063: 'J01', com022: 'CAG', com036: '02' },
        { cNode: '030203', pNode: '030200', name: 'Some Unholy War', length: '2:21',        com063: 'J01', com022: 'CLR', com036: '04' },
        { cNode: '030204', pNode: '030200', name: 'Wake Up Alone', length: '3:43',          com063: 'J01', com022: 'POT', com036: '06' },
        { cNode: '030205', pNode: '030200', name: 'Tears Dry On Their Own', length: '1:25', com063: 'J01', com022: 'COL', com036: '01' }
    
  ];

  private treeViewItemList = [
    {cNode: 'p1',     pNode: '', name: 'name-p1'},
    {cNode: 'c1p1',   pNode: 'p1', name: 'name-c1p1'},
    {cNode: 'c2p1',   pNode: 'p1', name: 'name-c2p1'},
    {cNode: 'p2',     pNode: '', name: 'name-p2'},
    {cNode: 'c1p2',   pNode: 'p2', name: 'name-c1p2'},
    {cNode: 'c1c1p2', pNode: 'c1p2', name: 'name-c1c1p2'},
    {cNode: 'p3',     pNode: '', name: 'name-p3', children: [{}]},
    {cNode: 'p4',     pNode: '', name: 'name-p4', children: [{}]}
  ];

  public treeSource: Array<any> = []; // ArrayUtil.arrayToTree를 통해 만들어진 TreeObject
  public treeViewSelected = ''; // treeView 선택항목 표시
  @ViewChild('treeView') private treeView!: wjcNav.TreeView;

  /**
   * 서비스는 생성자에서 선언한다.(singletone)
   */
  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private cmmCodeService: CmmCodeService, // 처리대상 서비스
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'TREE GRID';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '목록을 트리형태로 표시하는 예제',
      'DB에서 계층형 쿼리로 조회된 목록을 트리로 변환하여 표시'
    ];
    const treeItems = ArrayUtil.copy(this.treeViewItemList); // 원본 유지
    this.treeSource = ArrayUtil.arrayToTree(treeItems, {parentProperty: 'pNode', customID: 'cNode'});
  }

  ngAfterViewInit(){
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  /**
   * grid Initialize : 그리드 초기화
   * 헤더 및 컬럼의 레이아웃을 정의한다.
   */
  public event_initGrid(flexGrid: WjFlexGrid){
    const gridLayout = [
      {header: 'Name',    binding: 'name', width: '2*', align: 'left'},
      {header: 'length',  binding: 'length', width: '*', align: 'center'},
      {header: 'COM063',  binding: 'com063', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0063')},
      {header: 'COM022',  binding: 'com022', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0022')},
      {header: 'COM036',  binding: 'com036', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0036')}
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  public click_Reset(){
    this.gridList = new wjcCore.CollectionView<any>([]);
    this.treeView.nodes.forEach((item: any)=>{ // 최상위 노드
      item.isChecked = false; // 체크 해제
    });
  }

  public click_Search(){
    const treeData = ArrayUtil.arrayToTree(this.itemSource, {parentProperty: 'pNode', customID: 'cNode'});
    this.gridList = new wjcCore.CollectionView(treeData);
  }

  /**
   * Tree data의 로딩이 끝난 후 초기화작업
   */
  public event_initTreeView(treeView: wjcNav.TreeView){
    // treeView.collapseToLevel(0); // 모든 노드를 닫는다.
    treeView.collapseToLevel(100); // 모든 노드를 연다.
  }

  /**
   * Tree의 특정 노드를 체크한다.
   */
  public click_setCheck(treeView: wjcNav.TreeView){
    const flattenItems = ArrayUtil.flattenItems(this.treeSource, 'children');
    this.unCheckStyle(treeView, flattenItems);
    for(let i = 0; i<flattenItems.length; i++){
      if(flattenItems[i].cNode === 'c2p1'){
        this.checkTreeNode(treeView, flattenItems[i]);
      }
    }
  }

  /**
   * Tree노드 체크처리
   */
  private checkTreeNode(treeView: wjcNav.TreeView, item:any){
    const node = treeView.getNode(item);
    node.setChecked(true, true);
    node.element.style.color = '#ff0000';
  }

  private unCheckStyle(treeView: wjcNav.TreeView, flattenItems: Array<any>){
    for(let i = 0; i < flattenItems.length; i++){
      const node = treeView.getNode(flattenItems[i]);
      node.element.style.color = '#666666';
    }
  }

  /**
   * Tree Node를 선택했을시의 이벤트
   * 하위노드를 재조회하여 재구성하는 경우에 대한 예시
   */
  public event_itemClicked(treeView: wjcNav.TreeView){
    const item = 'Navigating to *** ' + treeView.selectedItem.name + ' ***';
    console.log('=navTo=' + item);

    const selectedItem = treeView.selectedItem; // 선택항목
    const selectedIndex = treeView.selectedNode.index; // 선택 index
    const treeItems = ArrayUtil.copy(this.treeViewItemList); // 1단계 tree 복제
    let addItems: Array<any> = [];

    if(treeView.selectedNode.level === 0){ // 1단계 노드인 경우
      if(selectedItem.name === 'name-p3'){
        addItems = [
          {cNode: 'c1p3', pNode: 'p3', name: 'name-c1p3'},
          {cNode: 'c2p3', pNode: 'p3', name: 'name-c2p3'}
        ];
      }else if(selectedItem.name === 'name-p4'){
        addItems = [
          {cNode: 'c1p4', pNode: 'p4', name: 'name-c1p4'},
          {cNode: 'c2p4', pNode: 'p4', name: 'name-c2p4'},
          {cNode: 'c1c2p4', pNode: 'c2p4', name: 'name-c1c2p4'}
        ];
      }

      ArrayUtil.pushAll(treeItems, addItems);
      this.treeSource = ArrayUtil.arrayToTree(treeItems, {parentProperty: 'pNode', customID: 'cNode'});
      setTimeout(()=>{ // 업데이트를 마치고 선택된 노드를 펼친다.
        // treeView.nodes[selectedIndex].select();
        treeView.nodes[selectedIndex].isCollapsed = false;
      }, 100);
    }
  }

  /**
   * Tree Node의 체크박스를 클릭했을 시의 이벤트
   */
  public event_checkedItems(treeView: wjcNav.TreeView) {
    const items = treeView.checkedItems;
    let msg = '';
    if (items.length) {
      msg = '<p><b>Checked Items:</b></p><ol>\r\n';
      for (let i = 0; i < items.length; i++) {
        msg += '<li>' + items[i].name + '</li>\r\n';
      }
      msg += '</ol>';
    }
    this.treeViewSelected = msg;
  }

  /**
   * 체크값이 변경된 경우 발생
   */
  public event_isCheckedChanged(event: wjcNav.FormatNodeEventArgs){
    const treeNode: wjcNav.TreeNode = event['node'];

    this.checkStyleTreeNode(treeNode, treeNode.isChecked);

    // 상위노드 확인
    if(ObjectUtil.hasValue(treeNode.parentNode)){
      let allChecked = true;
      const nodes = treeNode.parentNode.nodes;
      for(let i = 0; i<nodes.length; i++){
        if( ! nodes[i].isChecked){
          allChecked = false;
          break;
        }
      }
      if(allChecked){
        treeNode.parentNode.element.style.color = '#ff0000';
      }else{
        treeNode.parentNode.element.style.color = '#666666';
      }
    }
  }

  /**
   * 해당 노드의 스타일 변경
   */
  private checkStyleTreeNode(treeNode: wjcNav.TreeNode, checked:boolean){
    if(checked){
      treeNode.element.style.color = '#ff0000';
      if(treeNode.hasChildren){ // 하위노드 체크
        for(let i = 0; i<treeNode.nodes.length; i++){
          this.checkStyleTreeNode(treeNode.nodes[i], true);
        }
      }
    }else{
      treeNode.element.style.color = '#666666';
      if(treeNode.hasChildren){
        for(let i = 0; i<treeNode.nodes.length; i++){
          this.checkStyleTreeNode(treeNode.nodes[i], false);
        }
      }
    }
  }


}
