import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef, ViewChildren, QueryList } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';

import { ArrayUtil, CmmGatewayService, ObjectUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { WijmoUtil } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';
import { ComDynamicGridInputComponent, ComDynamicLayoutVo } from 'com-lib';
import { ComDynamicService } from 'com-lib';
import { ComDynamicInputComponent } from 'com-lib';
import { SmpDynamicService } from '../../services/smp-dynamic.service';
import { SmpDynamicVo } from '../model/smp-dynamic-vo';

@Injectable()
export class SmpDynamic010ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0003,COM_0006,COM_0016,COM_0022,CAG_0001,POT_0053,POT_0054,POT_0040';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

/**
 * !==가변컬럼처리==!
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'smp-dynamic010',
  templateUrl: './smp-dynamic010.component.html',
  styleUrls: ['./smp-dynamic010.component.css']
})
export class SmpDynamic010Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public detlVo: SmpCodeVo = new SmpCodeVo();
  public detlForm!: FormGroup;

  public sadVo: SmpCodeVo = new SmpCodeVo();

  public editList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public searchTp: Array<ItemInf> = [];

  public isRegist = false;
  public detlEdit = false;

  public dynamicLayout: Array<any> = [];
  public bizValidScript = '';

  public uiList: Array<any> = []; 

  public globalData: any;

  /** SAD신고서 FormGroup */
  public sadForm: FormGroup;

  public tooltipData: any;

  public uniqId = 'SGW-20230914162827-6fabe5cb-02d5-4017-8457-356c4c10dc0d';

  @ViewChildren('dynamicInput')
  private dynamicInput: QueryList<ComDynamicInputComponent>;

  @ViewChildren('dynamicGrid')
  private dynamicGrid: QueryList<ComDynamicGridInputComponent>;
  
  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private comDynamicService: ComDynamicService,
    private smpDynamicService: SmpDynamicService,
    private cmmGateway: CmmGatewayService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {

    this.pageHeader.title = 'Dynamic Column Input';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      
    ];
    
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    this.sadForm = this.formUtil.getFormGroup(this.sadVo, this.sadVo.inputValid);

    this.tooltipData = [{A : 'A'}, {B : 'B'}, {C : 'C'}];

    this.searchTp = [
      {item: 'BSC', itemNm: 'Basic Type'},
      {item: 'OTH', itemNm: 'Other Type'}
    ];
    this.searchVo.searchCondition = 'BSC';
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
      this.ui_Create();
    });
  }

  public ui_Create() {

    const vo = new SmpDynamicVo();
    vo.docCd = 'MOA-0001';
    vo.uniqId = this.uniqId;

    const url1 = 'sgw/sgw0101/select_ex.do';
    const url2 = 'sgw/sgw0101/select2_ex.do';
    this.cmmGateway.post(url2, vo)
    .subscribe((res: any) => {

      this.globalData = res;
      console.log('res', res);

      console.log('res2', res.dataMpngMap);

      for(const [index, [key1, value1]] of Object.entries(Object.entries(res.sctnList))) {
        this.uiList.push({
          sctnCd : key1, // 탭코드
          sctnNm : this.cmmCodeService.getCode('POT_0054', key1), // 탭명
          gridYn : res.sctnList[key1][0].gridYn,
          subGrpList : [],
        });
        
        const tempSubGrpList = [];
        for(const [key2, value2] of Object.entries(res.subGrpList[key1])) {
          tempSubGrpList.push({
            sctnCd : key1,
            sctnNm : this.cmmCodeService.getCode('POT_0054', key1),
            subGrpCd : key2,
            subGrpNm : this.cmmCodeService.getCode('POT_0053', key2),
            columnList : res.subGrpList[key1][key2],
            gridDataList : []
          });
        }
        this.uiList.at(Number(index)).subGrpList = tempSubGrpList;
      }

      console.log('this.uiList', this.uiList);

      setTimeout(() => {
        // this.dynamicGrid.get(0).itemSource = testData;
        // console.log('dynamicGrid', this.dynamicGrid.get(0));
      });

    });

  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.smpDynamicService.selectDynamicLayout(this.searchVo.searchCondition).subscribe((res: any) => {
      res.resultList.map((item: ComDynamicLayoutVo) => item.chkSel = false);
      this.editList = new wjcCore.CollectionView(res.resultList);
      // if(res.bizValidScript) {
      //   this.bizValidScript = res.bizValidScript;
      // }
      this.click_applyLayout();
    });

    this.detlVo = new SmpCodeVo();

    this.isRegist = false;
    this.detlEdit = false;
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initEditGrid(editGrid: WjFlexGrid){
    const codeWidth = this.comDynamicService.codeWidth;
    const codeInput = this.comDynamicService.codeInput;
    const gridLayout = [
      {header: '', binding: 'chkSel', width: 40},
      {header: 'LABEL',      binding: 'label',  width: 150, cssClass: 'wijmo-cell-edit'},
      {header: 'PROP_NM',    binding: 'propNm', width: 100, cssClass: 'wijmo-cell-edit'},
      {header: 'INPUT',      binding: 'input',  width: 100, dataMap: WijmoUtil.buildDataMap(codeInput), cssClass: 'wijmo-cell-edit'},
      {header: 'WIDTH',      binding: 'width',  width: 110, dataMap: WijmoUtil.buildDataMap(codeWidth), cssClass: 'wijmo-cell-edit'},
      {header: 'VALIDATION', binding: 'valid',  width: '*', cssClass: 'wijmo-cell-edit'}
    ];
    const grid = new ColumnProvider(editGrid, gridLayout);
  }

  /**
   * 조회버튼 클릭
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.cmmCodeService_selectListCode(0);
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * 목록 조회
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;

    const vo = new SmpDynamicVo();
    vo.docCd = 'MOA-0001';
    this.cmmGateway.post('sgw/sgw0101/select_ex.do', vo)
    .subscribe((res: any) => {
      // console.log('res', res);

      this.editList = new wjcCore.CollectionView(res.resultList);
    });

    // this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
    //   if(ArrayUtil.isNotEmpty(res.resultList)){
    //     this.detlVo = res.resultList[0];
    //     this.detlVo.dynamicData = ArrayUtil.copy(this.smpDynamicService.dynamicData);
    //   }else{
    //     this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
    //   }
    //   this.isRegist = false;
    //   this.detlEdit = true;
    // });
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New() {
    this.detlVo = new SmpCodeVo();
    this.isRegist = true;
    this.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    let validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);

    validResult = this.dynamicInput[0].validForm(validResult);
    if(validResult !== 'true'){ // Form Validation 결과 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    if(!this.dynamicInput[0].bizValid(this.detlVo)){
      return;
    }
    // 서버처리 진행
    this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    let validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    validResult = this.dynamicInput[0].validForm(validResult);
    if(validResult !== 'true'){ // Form Validation 결과 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return;
    }
    if(!this.dynamicInput[0].bizValid(this.detlVo)){
      return;
    }
    // 서버처리 진행
    this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
  }

  public click_Delete() {

    const vo = new SmpDynamicVo();
    vo.uniqId = this.uniqId;
    
    this.cmmGateway.post('sgw/sgw0101/delete_ex.do', vo)
    .subscribe((res: any) => {
      // console.log('res', res);
    });
  }

  /**
   * Layout change
   */
  public click_applyLayout() {
    this.dynamicLayout = ArrayUtil.copy(this.editList.items);
    // this.dynamicInput[0].bizValidScript = this.bizValidScript;

    // console.log('this.dynamicLayout', this.dynamicLayout);
    // console.log('this.detlVo.dynamicData', this.detlVo.dynamicData);
  }

  public click_History() {
    this.formUtil.showHistory(this.detlVo);
  }

  public event_selectTab(tabIndex: number, item: any, event: any) {
    
    if(!event.hasOwnProperty('tabset')) {
      return;
    }

    const gridYn = item.gridYn;
    if(gridYn === 'Y') {
      const sctnCd = item.sctnCd;
      const colList = this.globalData.resultList.filter((f: { sctnCd: string; }) => f.sctnCd === sctnCd);
      const gridObj = {};
      colList.map((m: { colId: string | number; }) => {
        gridObj[m.colId] = '';
      });

      // console.log('gridObj', gridObj);
      
      const sctnList = this.globalData.sctnList[sctnCd];
      const minLvlDgcnt = sctnList.reduce((min: number, r: any) => {
        return r.lvlDgcnt < min ? r.lvlDgcnt : min;
      }, sctnList[0].lvlDgcnt);

      const trgtTblNm = sctnList.filter((f: { lvlDgcnt: number; }) => f.lvlDgcnt === minLvlDgcnt)[0]?.trgtTblNm; // 현재 탭의 메인 테이블
      const prentGridList = this.globalData[trgtTblNm]; // 해당탭 그리드 데이터

      // 하위 테이블 조회(제네럴 제외 전체 영역으로 확장해야 함)
      const childGridList = [
        // ...this.globalData['dices.entity.sgw.TbSgwGovcbrGnrl'],
        ...this.globalData['dices.entity.sgw.TbSgwGovcbrCmdt'],
        ...this.globalData['dices.entity.sgw.TbSgwGovcbrPaty']
      ].filter(f => (f.tblNm === trgtTblNm || f.reffTblNm === trgtTblNm));

      const resultList = []; // 최종 결과물
      const targetColMpngMap = this.globalData.targetColMpngMap; // trgtTblNm + sctnCd + colId = trgtColNm; DB컬럼
      const colMpngMap = this.globalData.colMpngMap; // trgtTblNm + trgtColNm + lvlDgcnt + grpDgcnt = colId; 화면컬럼
      const dataMpngMap = this.globalData.dataMpngMap; // tableNm + fieldName + rowSrno + lvlDgcnt + grpDgcnt = value; 저장값

      // 가상 row 생성
      for(let i=0; i<prentGridList.length; i++) {
        const obj = { ...gridObj };
        resultList[i] = obj;
      }

      for(let i=0; i<childGridList.length; i++) {
        const vo = childGridList[i];
        const obj = { ...gridObj };
        const lvlDgcnt: number = vo.lvlDgcnt;
        const grpDgcnt: number = vo.grpDgcnt;
        const rowSrno: number = vo.rowSrno;
        const tblNm: string = vo.tblNm;
        const rowNum: number = (rowSrno - 1);
        Object.getOwnPropertyNames(obj).forEach((element: any) => {
          const tKey = tblNm + '-' + sctnCd + '-' + element; // trgtColNm;
          const trgtColNm = targetColMpngMap[tKey]; // db에서 사용하는 컬럼 불러옴 patyNm
          if(trgtColNm) {
            const cKey = tblNm + '-' + trgtColNm + '-' + lvlDgcnt + '-' + grpDgcnt; // colId;
            const colId = colMpngMap[cKey]; // 화면에서 사용하는 컬럼 exprNm, imprNm
            if(colId) {
              const dKey = tblNm + '-' + trgtColNm + '-' + rowSrno + '-' + lvlDgcnt + '-' + grpDgcnt; // value;
              const value = dataMpngMap[dKey];
              // console.log(
              //   'index', i
              // , 'trgtColNm', trgtColNm
              // , 'colId', colId
              // , 'rowSrno', rowSrno
              // , 'lvlDgcnt', lvlDgcnt
              // , 'grpDgcnt', grpDgcnt
              // , 'element', element
              // , 'rowNum', rowNum
              // , 'value', value
              // );
              if(colId === element) resultList[rowNum][element] = value ?? '';
            }
          }
        });
      }

      setTimeout(() => {
        // this.dynamicGrid.get(0).itemSource = resultList;
      });
      
      console.log('resultList', resultList);
    }
  }

  public event_selectTab2(tabIndex: number, item: any, event: any) {
    
    if(!event.hasOwnProperty('tabset')) {
      return;
    }

    const gridYn = item.gridYn;
    if(gridYn === 'Y') {

      setTimeout(() => {
        this.dynamicGrid.get(0).itemSource = this.globalData['gridMap'][item.sctnCd];
      });

    }
  }

  public click_Regist2(dvsn: boolean) {
    
    // console.log('dynamicInput', this.dynamicInput);
    // console.log('uiList', this.uiList);

    const saveList = [];

    // 일반
    this.uiList.filter(f1 => {
      f1.gridYn === 'N' && f1?.subGrpList.filter((f2: { columnList: any; }) => {
        saveList.push(...f2.columnList);
      });
    });

    // 그리드
    this.uiList.filter(f1 => {
      f1.gridYn === 'Y' && f1?.subGrpList.filter((f2: any) => {
        f2.gridDataList.forEach((v: any) => {
          const data = ArrayUtil.copy(f2?.columnList.filter((f3: { colId: string; }) => f3.colId === v.propNm));
          data[0]['value'] = v.value;
          data[0]['rowSrno'] = v.rnum;
          saveList.push(...data);
        });
      });
    });

    console.log('save uiList', this.uiList);
    console.log('saveList', saveList);

    let url = '';
    if(dvsn) {
      url = 'sgw/sgw0101/insert_ex.do';
    } else {
      url = 'sgw/sgw0101/update_ex.do';
    }

    const vo = new SmpDynamicVo();
    vo.saveList = saveList;
    vo.uniqId = this.uniqId;

    this.cmmGateway.post(url, vo)
    .subscribe((res: any) => {
      console.log('res', res);
    });
  }

  public click_New2() {
    this.detlVo = new SmpCodeVo();
    this.isRegist = true;
    this.detlEdit = true;
  }

  public click_info1() {

    const vo = new SmpDynamicVo();
    vo.docCd = 'MOA-0001';
    vo.uniqId = this.uniqId;

    this.cmmGateway.post('sgw/sgw0101/select_validation_ex.do', vo)
    .subscribe((res: any) => {

      for(let i=0; i<res.resultList.length; i++) {
        const sctnCd = res.resultList[i].sctnCd;
        const subGrpCd = res.resultList[i].subGrpCd;
        const colId = res.resultList[i].colId;
        const labelTooltip = res.resultList[i].labelTooltip;

        const target = this.uiList
          .filter(f => f.sctnCd === sctnCd)[0].subGrpList
          .filter((f: { subGrpCd: string; }) => f.subGrpCd === subGrpCd)[0].columnList
          .filter((f: { colId: string; }) => f.colId === colId)[0];

        target.labelTooltip = labelTooltip;
        target.labelColor = 'red';
      }
    });
  }

  public click_info2() {

    const vo = new SmpDynamicVo();
    vo.docCd = 'MOA-0001';
    vo.uniqId = this.uniqId;

    this.cmmGateway.post('sgw/sgw0101/select_validation_ex.do', vo)
    .subscribe((res: any) => {

      for(let i=0; i<res.resultList.length; i++) {
        const sctnCd = res.resultList[i].sctnCd;
        const subGrpCd = res.resultList[i].subGrpCd;
        const colId = res.resultList[i].colId;
        const labelTooltip = res.resultList[i].labelTooltip;

        const target = this.uiList
          .filter(f => f.sctnCd === sctnCd)[0].subGrpList
          .filter((f: { subGrpCd: string; }) => f.subGrpCd === subGrpCd)[0].columnList
          .filter((f: { colId: string; }) => f.colId === colId)[0];

        target.labelTooltip = labelTooltip;
        target.labelColor = 'red';
      }
    });
  }

}

