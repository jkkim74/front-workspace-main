import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, ViewContainerRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { ItemInf } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';
import { SmpCompImportService } from '../../services/smp-comp-import.service';

@Component({
  selector: 'smp-comp002',
  templateUrl: './smp-comp002.component.html',
  styleUrls: ['./smp-comp002.component.css']
})
export class SmpComp002Component extends CmmBase implements OnInit, AfterViewInit {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  
  /** VO, FROM */
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public searchForm!: FormGroup;
  public detlVo: SmpCodeVo = new SmpCodeVo();

  /** Search Range */
  public searchRange: Array<string> = [];

  /** General Variable */
  public isRegist = false; // 등록준비상태

  public codeYN: Array<ItemInf> = [];

  @ViewChild('gridLoader', {read: ViewContainerRef}) gridLoader!: ViewContainerRef;
  @ViewChild('detlLoader', {read: ViewContainerRef}) detlLoader!: ViewContainerRef;
  public gridRef: any;
  public detlRef: any;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private smpCompImportService: SmpCompImportService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'Load Component';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      '외부 컴포넌트 Load',
      '단위업무 외에서 컴포넌트 재활용'
    ];

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);

    this.codeYN = [
      {item: 'Y', itemNm: 'Yes'},
      {item: 'N', itemNm: 'No'}
    ];
  }

  ngAfterViewInit(): void {
    this.loadReady().then(()=>{
      setTimeout(()=>{
        this.click_Reset();
      });
    });
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.searchVo = new CmmCodeVo();
    this.searchVo.useYn = 'Y';
    this.searchVo.searchKeywordFrom = DateUtil.getToday(-7);
    this.searchVo.searchKeywordTo = DateUtil.getToday();
    this.searchRange = [this.searchVo.searchKeywordFrom, this.searchVo.searchKeywordTo];

    this.gridRef.comp_Reset();
    this.detlRef.comp_Reset();

    this.isRegist = false;
    this.detlRef.detlEdit = false;
  }

  public async loadReady(){
    const gridComp = await this.smpCompImportService.importComponent('SmpLoadGridComponent');
    this.grid_loadComponents(gridComp);

    const detlComp = await this.smpCompImportService.importComponent('SmpLoadDetlComponent');
    this.detl_loadComponents(detlComp);
  }

  private grid_loadComponents(component: any) {
    this.gridLoader.clear();
    this.gridRef = this.gridLoader.createComponent(component).instance;
    // 자식 컴포넌트에서 보내는 이벤트 처리
    this.gridRef.selectList.subscribe((event: any) => {
      this.event_selectList(event);
    });
    this.gridRef.selectGrid.subscribe((event: any) => {
      this.event_selectGrid(event);
    });
  }

  private detl_loadComponents( component, loadedEvents?:any ) {
    this.detlLoader.clear();
    this.detlRef = this.gridLoader.createComponent(component).instance;
    // 자식 컴포넌트에서 보내는 이벤트 처리
    this.detlRef.outputEvent.subscribe((event: any) => {
      this.event_detlOutput(event);
    });
  }

  /**
   * SearchRange Change Event : 범위달력 처리 이벤트
   */
  public event_changedRange(value: Array<string>): void{
    this.searchVo.searchKeywordFrom = value[0];
    this.searchVo.searchKeywordTo = value[1];
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){ // Form Validation 결과 이상이 없는 경우
      this.gridRef.cmmCodeService_selectListCode(0); // 목록 조회
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * selectList Event
   */
  public event_selectList(event: any){
    this.isRegist = false;
    this.detlRef.detlEdit = false;
    this.detlRef.detlVo = new SmpCodeVo(); // Detail 초기화
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(item: SmpCodeVo){
    this.isRegist = false; // 등록모드 해제
    this.detlRef.detlEdit = true;
    this.detlRef.detlVo = item;
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
   public click_New(){
    this.detlRef.comp_New();
    this.isRegist = true; // 버튼활성화여부 처리
    this.detlRef.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    this.detlRef.comp_Regist();
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    this.detlRef.comp_Update();
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    this.detlRef.comp_Delete();
  }

  /**
   * 데이터 처리 후 그리드 목록 재조회
   */
  public event_detlOutput(event: any){
    this.gridRef.cmmCodeService_selectListCode(0); // 목록 조회
  }

}
