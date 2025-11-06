import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventEmitter, NO_ERRORS_SCHEMA } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrModule } from 'ngx-toastr';
import { ModalModule, BsModalRef } from 'ngx-bootstrap/modal';
import { CmmPagingComponent, CmmWjFlexGridComponent, PaginationInfoVo } from 'cmm-lib';

import { ComIttOrgnPopupComponent } from './com-itt-orgn-popup.component';
import { ComPopupService } from '../../services/com-popup.service';

describe('ComIttOrgnPopupComponent', () => {
  let component: ComIttOrgnPopupComponent;
  let fixture: ComponentFixture<ComIttOrgnPopupComponent>;
  let service: jasmine.SpyObj<ComPopupService>;
  let res: any = {};
  let bsModalRef: jasmine.SpyObj<BsModalRef>;

  beforeEach(async () => {
    const serviceSpy = jasmine.createSpyObj('ComPopupService', ['selectComIttOrgnList']);
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
		    TranslateModule.forRoot(),
        ToastrModule.forRoot(),
        ModalModule.forRoot(),
        BrowserAnimationsModule
      ],
	    schemas: [NO_ERRORS_SCHEMA],
      declarations: [ ComIttOrgnPopupComponent, CmmPagingComponent ],
      providers: [ 
        { provide: ComPopupService, useValue: serviceSpy },
        { provide: BsModalRef, useValue: { id: 1, content: {}, hide: () => {}, setClass: () => {}, onHide: new EventEmitter(), onHidden: new EventEmitter() } }  
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComIttOrgnPopupComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(ComPopupService) as jasmine.SpyObj<ComPopupService>;
    service.selectComIttOrgnList.and.returnValue(of(res));
    bsModalRef = TestBed.inject(BsModalRef) as jasmine.SpyObj<BsModalRef>;
    fixture.detectChanges();
  });

  it('Component should create', () => {
    expect(component).toBeTruthy();
  });

  it('#click_Reset', (done: DoneFn) => {
    setTimeout(()=>{
      component.click_Reset();
      expect(component.searchVo.orgnCd).withContext('orgnCd').toBe('');
      done(); // 테스트 종료
    });
  });

  it('#event_initGrid', () => {
    let gridFixture = TestBed.createComponent(CmmWjFlexGridComponent);
    let gridComp = gridFixture.componentInstance;
    component.event_initGrid(gridComp);

    expect(gridComp.columnHeaders.columns[0].header).withContext('Header: L_ORGN_CD').toBe('L_ORGN_CD');
    expect(gridComp.columnHeaders.columns[1].header).withContext('Header: L_ORGN_NM').toBe('L_ORGN_NM');
  });

  it('#click_Search', () => {
    res.resultList = [];
    component.click_Search();

    expect(service.selectComIttOrgnList).withContext('selectComIttOrgnList').toHaveBeenCalled(); // 목록호출 체크
  });

  it('#comPopupService_selectComIttOrgnList', () => {
    component.ittCd = 'CUPIA';
    res.resultList = [];
    component.comPopupService_selectComIttOrgnList(0);

    res.resultList = [{orgnCd: 'CUPIA00001', orgnNm: '조직명'}];
    component.comPopupService_selectComIttOrgnList(0);

    expect(service.selectComIttOrgnList).withContext('selectComIttOrgnList').toHaveBeenCalled(); // 목록호출 체크
  });

  it('#event_changedPagingInfo', () => {
    const pagingInfo = new PaginationInfoVo();
    pagingInfo.totalRecordCount = 10;
    component.event_changedPagingInfo(pagingInfo);

    expect(service.selectComIttOrgnList).withContext('selectComIttOrgnList').toHaveBeenCalled(); // 목록호출 체크
  });

  it('#event_selectGrid', () => {
    component.click_Reset();
    component.gridList.items.push({orgnCd: 'CUPIA00001', orgnNm: '조직명'});

    const event: any = {row: 0};
    component.gridList.currentPosition = 0;
    component.event_selectGrid(event);

    expect(component.outputParam).withContext('outputParam').toEqual({orgnCd: 'CUPIA00001', orgnNm: '조직명'});
  });

  it('#click_selectGrid', () => {
    component.click_Reset();
    component.gridList.items.push({orgnCd: 'CUPIA00001', orgnNm: '조직명'});

    const event: any = {row: 0};
    component.gridList.currentPosition = 0;
    component.click_selectGrid(event);

    expect(component.outputParam).withContext('outputParam').toEqual({orgnCd: 'CUPIA00001', orgnNm: '조직명'});
  });

  it('#click_Close', () => {
    component.click_Close({});

    expect(bsModalRef.hide).withContext('bsModalRef.hide').toBeTruthy(); // 팝업닫기 체크
  });
});
