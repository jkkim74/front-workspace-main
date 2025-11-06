import { Component, Injectable, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';

import { DateUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PageHeaderVo } from 'cmm-lib';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';
import { SmpCodeVo } from '../../model/smp-code-vo';
import { SmpExportGridComponent } from '../../shared/component/smp-export-grid/smp-export-grid.component';
import { SmpExportDetlComponent } from '../../shared/component/smp-export-detl/smp-export-detl.component';

@Injectable()
export class SmpComp001ResolveService {
  constructor(
    private cmmCodeService: CmmCodeService
  ) { }

  public codeSet = 'COM_0016, COM_0022';
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    // 하위 컴포넌트에서 사용될 코드를 포함하여 Resove 처리
    return this.cmmCodeService.setCodeList(this.codeSet);
  }
}

@Component({
  selector: 'smp-comp001',
  templateUrl: './smp-comp001.component.html',
  styleUrls: ['./smp-comp001.component.css']
})
export class SmpComp001Component extends CmmBase implements OnInit, AfterViewInit {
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
  public detlEdit = false; // 상세영역 수정상태

  @ViewChild('gridComp') private gridComp!: SmpExportGridComponent;
  @ViewChild('detlComp') private detlComp!: SmpExportDetlComponent;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = 'Export Component';
    this.pageHeader.scrnId = this.scrnId;
    this.pageHeader.pageGuide = [
      'Module정의에서 Export된 컴포넌트 사용',
      '단위업무 내에서 컴포넌트 재활용'
    ];

    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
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

    this.gridComp.comp_Reset(); // 목록 컴포넌트 초기화
    this.detlComp.comp_Reset(); // 상세 컴포넌트 초기화

    this.isRegist = false;
    this.detlEdit = false;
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
      this.gridComp.cmmCodeService_selectListCode(0); // 목록 조회
    }else{ // 이상이 있는 경우
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  /**
   * selectList Event
   */
  public event_selectList(event: any){
    this.isRegist = false;
    this.detlEdit = false;
    this.detlVo = new SmpCodeVo(); // Detail 초기화
  }

  /**
   * selectGrid Event
   */
  public event_selectGrid(item: SmpCodeVo){
    this.isRegist = false; // 등록모드 해제
    this.detlEdit = true;
    this.detlVo = item;
  }

  /**
   * [New]Button 처리 : 등록작업 준비
   */
  public click_New(){
    this.detlComp.comp_New();
    this.isRegist = true; // 버튼활성화여부 처리
    this.detlEdit = true;
  }

  /**
   * [Regist]Button 처리 : cmmCodeService.insertCode 호출
   */
  public click_Regist(){
    this.detlComp.comp_Regist();
  }

  /**
   * [Update]Button 처리 : cmmCodeService.updateCode 호출
   */
  public click_Update(){
    this.detlComp.comp_Update();
  }

  /**
   * [Delete]Button 처리 : cmmCodeService.deleteCode 호출
   */
  public click_Delete(){
    this.detlComp.comp_Delete();
  }

  /**
   * 데이터 처리 후 그리드 목록 재조회
   */
  public event_detlOutput(event: any){
    this.gridComp.cmmCodeService_selectListCode(0); // 목록 조회
  }

}
