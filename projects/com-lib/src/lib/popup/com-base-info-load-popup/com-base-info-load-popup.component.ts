import { Component, OnInit, NgZone, ElementRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';

import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { ComPopupService } from '../../services/com-popup.service';
import { ComBaseInfoExcelVo } from '../../model/com-baseinfo-excel-vo';
import { ExcelInf } from 'cmm-lib';
import { CmmGatewayService } from 'cmm-lib';
import { saveAs } from 'file-saver';

declare var $: any;

/**
 * 기준정보 엑셀 업로드
 *
 */
@Component({
  selector: 'com-base-info-load-popup',
  templateUrl: './com-base-info-load-popup.component.html',
  styleUrls: ['./com-base-info-load-popup.component.css']
})
export class ComBaseInfoLoadPopupComponent implements OnInit {

  private formUtil: FormUtil;
  public title =  'T_BASE_INFO_EXCEL_IMPORT';
  public detlForm!: FormGroup;
  public scrnId = '';

  public baseInfoExcelVo: ComBaseInfoExcelVo = new ComBaseInfoExcelVo(); // 기준(기초)정보 엑셀 업로드 VO

  // 국가정보
  private cntnInfo_sheet = [
    {header: 'A01',  binding: 'cntyCd2digit' }, // !==국가코드(2자리)==!
    {header: 'A02',  binding: 'cntyCd3digit' }, // !==국가코드(3자리)==!
    {header: 'A03',  binding: 'cntyNm'       }, // !==국가명==!
    {header: 'A04',  binding: 'currUtCd'     }, // !==통화단위코드==!
    {header: 'A05',  binding: 'dtFrmt'       }, // !==날자포멧==!
  ];

  // 해외거래처
  private ovbc_sheet = [
    {header: 'B01',  binding: 'ovrsBucnCd'   }, // !==해외거래처코드==!
    {header: 'B02',  binding: 'cntyCd2digit' }, // !==국가코드(2자리)==!
    {header: 'B03',  binding: 'coNm'         }, // !==업체명==!
    {header: 'B04',  binding: 'coAddr'       }, // !==업체주소==!
  ];

  // 업체 [COM_업체]
  private co_sheet = [
    {header: 'C01',  binding: 'tin'       , dataType: 'String' }, // !==사업자등록번호==!
    {header: 'C02',  binding: 'coTpCd'    , dataType: 'String' }, // !==업체구분코드==!
    {header: 'C03',  binding: 'coNm'      , dataType: 'String' }, // !==업체명==!
    {header: 'C04',  binding: 'coAddr'    , dataType: 'String' }, // !==업체주소==!
  ];

  // 업체사용자 [COM_업체사용자]
  private coUser_sheet = [
    {header: 'D01',  binding: 'tin'       , dataType: 'String' }, // !==사업자등록번호==!
    {header: 'D02',  binding: 'userId'    , dataType: 'String' }, // !==사용자ID==!
    {header: 'D03',  binding: 'pwd'       , dataType: 'String' }, // !==비밀번호==!
    {header: 'D04',  binding: 'eml'       , dataType: 'String' }, // !==이메일==!
    {header: 'D05',  binding: 'userNm'    , dataType: 'String' }, // !==사용자명==!
    {header: 'D06',  binding: 'emlRcpnYn' , dataType: 'String' }, // !==이메일수신여부==!
  ];

  // 업체신고코드 [COM_업체신고코드]
  private coDclrCd_sheet = [
    {header: 'E01',  binding: 'tin'         , dataType: 'String' }, // !==사업자등록번호==!
    {header: 'E02',  binding: 'coDclrTpCd'  , dataType: 'String' }, // !==업체신고유형코드==!
    {header: 'E03',  binding: 'coDclrCd'    , dataType: 'String' }, // !==업체신고코드==!
  ];

  // 세관조직 [POTI_조직]
  private cstmOrgn_sheet = [
    {header: 'F01',  binding: 'uprOrgnCd'       , dataType: 'String' }, // !==상위조직코드==!
    {header: 'F02',  binding: 'uprOrgnNm'       , dataType: 'String' }, // !==상위조직명==!
    {header: 'F03',  binding: 'orgnCd'          , dataType: 'String' }, // !==세관코드==!
    {header: 'F04',  binding: 'orgnNm'          , dataType: 'String' }, // !==세관명==!
    {header: 'F05',  binding: 'seaYn'           , dataType: 'String' }, // !==해상화물취급여부==!
    {header: 'F06',  binding: 'airYn'           , dataType: 'String' }, // !==항공화물취급여부==!
    {header: 'F07',  binding: 'roadYn'          , dataType: 'String' }, // !==육상화물취급여부==!
  ];

  // 세관직원 [POTI_직원]
  private cstmEmp_sheet = [
    {header: 'G01',  binding: 'orgnCd'       , dataType: 'String' }, // !==조직코드==!
    {header: 'G02',  binding: 'pbsrNo'       , dataType: 'String' }, // !==세관직원ID==!
    {header: 'G03',  binding: 'pwd'          , dataType: 'String' }, // !==비밀번호==!
    {header: 'G04',  binding: 'empNm'        , dataType: 'String' }, // !==세관직원명==!
    {header: 'G05',  binding: 'eml'          , dataType: 'String' }, // !==이메일==!
    {header: 'G06',  binding: 'mngrYn'       , dataType: 'String' }, // !==관리자여부==!
    {header: 'G07',  binding: 'emlRcpnYn'    , dataType: 'String' }, // !==이메일수신여부==!
    {header: 'G08',  binding: 'csclRespYn'   , dataType: 'String' }, // !==통관담당여부==!
    {header: 'G09',  binding: 'cagRespYn'    , dataType: 'String' }, // !==화물담당여부==!
    {header: 'G10',  binding: 'rskRespYn'    , dataType: 'String' }, // !==위험관리담당여부==!
  ];

  // 창고 [COM_창고]
  private whrs_sheet = [
    {header: 'H01',  binding: 'tin'         , dataType: 'String' }, // !==사업자등록번호==!
    {header: 'H02',  binding: 'coDclrCd'    , dataType: 'String' }, // !==창고코드==!
    {header: 'H03',  binding: 'wrhsNm'      , dataType: 'String' }, // !==창고명==!
    {header: 'H04',  binding: 'ldunPsblYn'  , dataType: 'String' }, // !==하역가능여부==!
    {header: 'H05',  binding: 'wrhsTpCd'    , dataType: 'String' }, // !==창고구분코드==!
    {header: 'H06',  binding: 'jrsdOrgnCd'  , dataType: 'String' }, // !==관할조직코드==!
    {header: 'H07',  binding: 'jrsdPbsrNo'  , dataType: 'String' }, // !==관할세관직원ID==!
  ];

  // 운송여정
  private trnpInry_sheet = [
    {header: 'I01',  binding: 'trnpInryMgmtNo' , dataType: 'String' }, // !==운송여정관리번호==!
    {header: 'I02',  binding: 'trnpInryNm'     , dataType: 'String' }, // !==운송여정명==!
    {header: 'I03',  binding: 'dprp'           , dataType: 'String' }, // !==출발지==!
    {header: 'I04',  binding: 'vlct1'          , dataType: 'String' }, // !==경유지1==!
    {header: 'I05',  binding: 'vlct2'          , dataType: 'String' }, // !==경유지2==!
    {header: 'I06',  binding: 'vlct3'          , dataType: 'String' }, // !==경유지3==!
    {header: 'I07',  binding: 'vlct4'          , dataType: 'String' }, // !==경유지4==!
    {header: 'I08',  binding: 'vlct5'          , dataType: 'String' }, // !==경유지5==!
    {header: 'I09',  binding: 'arlc'           , dataType: 'String' }, // !==도착지==!
    {header: 'I10',  binding: 'brdrPsgYn'      , dataType: 'String' }, // !==국경통과여부==!
    {header: 'I11',  binding: 'inryValdPrid'   , dataType: 'String' }, // !==운송기한==!
  ];

  // 환율
  private fxrt_sheet = [
    {header: 'J01',  binding: 'currCd'   , dataType: 'String' }, // !==통화코드==!
    {header: 'J02',  binding: 'fxrt'     , dataType: 'String' }, // !==환율==!
  ];

  public multiLayout: Array<ExcelInf> = [
    {sheetNm: '국가정보',            layout: this.cntnInfo_sheet},
    {sheetNm: '해외거래처',          layout: this.ovbc_sheet},
    {sheetNm: '업체',                layout: this.co_sheet},
    {sheetNm: '업체사용자',          layout: this.coUser_sheet},
    {sheetNm: '업체신고코드',        layout: this.coDclrCd_sheet},
    {sheetNm: '세관조직',            layout: this.cstmOrgn_sheet},
    {sheetNm: '세관직원',            layout: this.cstmEmp_sheet},
    {sheetNm: '창고',                layout: this.whrs_sheet},
    {sheetNm: '운송여정',            layout: this.trnpInry_sheet},
    {sheetNm: '환율',               layout: this.fxrt_sheet},
  ];

  constructor(
    private router: Router,
    private zone: NgZone,
    private cmmCodeService: CmmCodeService,
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    private comPopupService: ComPopupService,
    private route: ActivatedRoute, // Resolve guard에서 조회된 데이터를 불러올 경우 처리
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public cmmGateway: CmmGatewayService
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.detlForm = this.formUtil.getFormGroup(this.baseInfoExcelVo);
    setTimeout(()=>{
      this.formUtil.changeWinSize();
    });
  }

  /**
   * Evénement d'erreur de chargement du fichier excel
   * !==엑셀 업로드 에러 이벤트==!
   */
  public event_xlsLoadError(error) {
    this.formUtil.modalMessage('warning', 'msg.00458', 'T_WARN');
  }

  /**
   * @TODO:번역필요
   * !== 엑셀템플릿 다운로드 ==!
   */
  public click_excelTemplate(){
    const excelNm = 'ExcelTemplate_BaseInfo.xlsx';
    const excelUrl: string = 'down/excel/pote/' + excelNm;

    this.cmmGateway.getAssets(excelUrl, { responseType: 'blob' }).subscribe((res) => {
      saveAs(res, excelNm);
    }, (error)=>{
      // Fichier introuvable. !==파일을 찾을 수 없습니다.==!
      this.formUtil.toastrMessage('warning', 'msg.00141', 'T_WARN');
    });
  }

  /**
   * 	@TODO 번역필요
   *  !== 기초(기준)정보 엑셀 파일을 업로드한다. ==!
   */
  public click_uploadBaseInfoXls(multiItemSource: any) {
    const sheet1: Array<any> = multiItemSource['국가정보'];
    const sheet2: Array<any> = multiItemSource['해외거래처'];
    const sheet3: Array<any> = multiItemSource['업체'];
    const sheet4: Array<any> = multiItemSource['업체사용자'];
    const sheet5: Array<any> = multiItemSource['업체신고코드'];
    const sheet6: Array<any> = multiItemSource['세관조직'];
    const sheet7: Array<any> = multiItemSource['세관직원'];
    const sheet8: Array<any> = multiItemSource['창고'];
    const sheet9: Array<any> = multiItemSource['운송여정'];
    const sheet10: Array<any> = multiItemSource['환율'];

    const tmpVo: ComBaseInfoExcelVo = new ComBaseInfoExcelVo(sheet1[0]);

    // 국가정보
    this.baseInfoExcelVo.cntyCd2digit = tmpVo.cntyCd2digit;
    this.baseInfoExcelVo.cntyCd3digit = tmpVo.cntyCd3digit;
    this.baseInfoExcelVo.cntyNm       = tmpVo.cntyNm;
    this.baseInfoExcelVo.currUtCd     = tmpVo.currUtCd;
    this.baseInfoExcelVo.dtFrmt       = tmpVo.dtFrmt;

    // 해외거래처
    this.baseInfoExcelVo.comOvbcVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet2.length; i++) {
      if(StringUtil.isNotBlank(sheet2[i].ovrsBucnCd) && sheet2[i].ovrsBucnCd !== 'undefined') {
        this.baseInfoExcelVo.comOvbcVoList[i] = new ComBaseInfoExcelVo(sheet2[i]);
      }
    }

    // 업체
    this.baseInfoExcelVo.comCoVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet3.length; i++) {
      if(StringUtil.isNotBlank(sheet3[i].tin) && sheet3[i].tin !== 'undefined') {
        this.baseInfoExcelVo.comCoVoList[i] = new ComBaseInfoExcelVo(sheet3[i]);
      }
    }

    // 업체사용자
    this.baseInfoExcelVo.comCoUserVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet4.length; i++) {
      if(StringUtil.isNotBlank(sheet4[i].tin) && sheet4[i].tin !== 'undefined' &&
         StringUtil.isNotBlank(sheet4[i].userId) && sheet4[i].userId !== 'undefined' ) {
        this.baseInfoExcelVo.comCoUserVoList[i] = new ComBaseInfoExcelVo(sheet4[i]);
      }
    }

    // 업체신고코드
    this.baseInfoExcelVo.comCoDclrCdVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet5.length; i++) {
      if(StringUtil.isNotBlank(sheet5[i].tin) && sheet5[i].tin !== 'undefined' &&
         StringUtil.isNotBlank(sheet5[i].coDclrCd) && sheet5[i].coDclrCd !== 'undefined' ) {
        this.baseInfoExcelVo.comCoDclrCdVoList[i] = new ComBaseInfoExcelVo(sheet5[i]);
      }
    }

    // 세관조직
    this.baseInfoExcelVo.orgnVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet6.length; i++) {
      if(StringUtil.isNotBlank(sheet6[i].orgnCd) && sheet6[i].orgnCd !== 'undefined' ) {
        this.baseInfoExcelVo.orgnVoList[i] = new ComBaseInfoExcelVo(sheet6[i]);
      }
    }

    // 세관직원
    this.baseInfoExcelVo.comEmpInfoVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet7.length; i++) {
      if(StringUtil.isNotBlank(sheet7[i].pbsrNo) && sheet7[i].pbsrNo !== 'undefined' ) {
        this.baseInfoExcelVo.comEmpInfoVoList[i] = new ComBaseInfoExcelVo(sheet7[i]);
      }
    }

    // 창고
    this.baseInfoExcelVo.comWrhsVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet8.length; i++) {
      if(StringUtil.isNotBlank(sheet8[i].tin) && sheet8[i].tin !== 'undefined' &&
         StringUtil.isNotBlank(sheet8[i].coDclrCd) && sheet8[i].coDclrCd !== 'undefined' ) {
        this.baseInfoExcelVo.comWrhsVoList[i] = new ComBaseInfoExcelVo(sheet8[i]);
      }
    }

    // 운송여정
    this.baseInfoExcelVo.trnpInryVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet9.length; i++) {
      if(StringUtil.isNotBlank(sheet9[i].trnpInryMgmtNo) && sheet9[i].trnpInryMgmtNo !== 'undefined') {
        this.baseInfoExcelVo.trnpInryVoList[i] = new ComBaseInfoExcelVo(sheet9[i]);
      }
    }

    // 환율
    this.baseInfoExcelVo.fxrtVoList =  new Array<ComBaseInfoExcelVo>();
    for(let i = 0; i < sheet10.length; i++) {
      if(StringUtil.isNotBlank(sheet10[i].currCd) && sheet10[i].sheet10 !== 'undefined') {
        this.baseInfoExcelVo.fxrtVoList[i] = new ComBaseInfoExcelVo(sheet10[i]);
      }
    }

    // 오류검증(엑셀작성자료)
    const msg = this.validCheck(this.baseInfoExcelVo);

    // 오류존재시
    if(StringUtil.isNotBlank(msg)) {
      this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
      return false;
    }

    // 서버전송
    this.comPopupService.excelImportBaseInfo(this.baseInfoExcelVo).subscribe(res => {

      if(res.excelCheckList !== null && res.excelCheckList.length > 0 && res.excelCheckList[0] !== 'success' ){ // 오류검증
        let errorList = '';

        for (let i = 0; i < res.excelCheckList.length; i++){
          errorList += this.localeService.messageformat(res.excelCheckList[i]) + '<br/>';
        }
        this.formUtil.modalMessage('warning', errorList, 'T_WARN');

      } else if(res.excelCheckList[0] === 'success'){ // 등록성공
        // 파라메터 초기화 후 재 로딩
        this.cmmCodeService.resetParam();

        this.formUtil.toastrMessage('info', 'msg.00084', 'T_INFO');
        this.formUtil.modalMessage('info', this.localeService.messageformat('msg.00084'), 'T_INFO');
      } else { // 기타오류
        this.formUtil.toastrMessage('warning', 'msg.00298', 'T_WARN');
      }
    });
    return true;
  }

  /**
   * 	@TODO 번역필요
   *  !== 엑셀입력항목 오류검증 ==!
   */
  private validCheck(baseInfoExcelVo: ComBaseInfoExcelVo) {

    let msg = '';
    let tempBaseInfoExcelVo = new ComBaseInfoExcelVo();

    // formGroup
    const cntnInfoForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.cntnInfoValid);
    const ovbcForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.ovbcValid);
    const coForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.coValid);
    const coUserForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.coUserValid);
    const coDclrCdForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.coDclrCdValid);
    const cstmOrgnForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.cstmOrgnValid);
    const cstmEmpForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.cstmEmpValid);
    const whrsForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.whrsValid);
    const trnpInryForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.trnpInryValid);
    const fxrtForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.fxrtValid);

    // 국가정보 //////////////////////////
    let validResult = this.formUtil.formValidMessage(cntnInfoForm, baseInfoExcelVo);
    if (validResult !== 'true') {
      msg += '[국가정보]';
      msg += validResult ;
    }

    // 해외거래처 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.comOvbcVoList == null || baseInfoExcelVo.comOvbcVoList.length === 0) {
      msg += '[해외거래처] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('L_OVBC')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // form validation
    for(let i = 0; i < baseInfoExcelVo.comOvbcVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.comOvbcVoList[i];
      // 오류검증[해외거래처]
      validResult = this.formUtil.formValidMessage(ovbcForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[해외거래처][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.comOvbcVoList, '[해외거래처]', 'ovrsBucnCd');

    // 업체 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.comCoVoList == null || baseInfoExcelVo.comCoVoList.length === 0) {
      msg += '[업체] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('T_CO')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[업체]
    for(let i = 0; i < baseInfoExcelVo.comCoVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.comCoVoList[i];
      validResult = this.formUtil.formValidMessage(coForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[업체][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.comCoVoList, '[업체]', 'tin');

    // 업체사용자 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.comCoUserVoList == null || baseInfoExcelVo.comCoUserVoList.length === 0) {
      msg += '[업체사용자] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('T_CO_USER')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[업체사용자]
    for(let i = 0; i < baseInfoExcelVo.comCoUserVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.comCoUserVoList[i];
      validResult = this.formUtil.formValidMessage(coUserForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[업체사용자][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.comCoUserVoList, '[업체사용자]', 'userId');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.comCoVoList, 'tin', baseInfoExcelVo.comCoUserVoList, 'tin', '[업체사용자]');

    // 업체신고코드 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.comCoDclrCdVoList == null || baseInfoExcelVo.comCoDclrCdVoList.length === 0) {
      msg += '[업체신고코드] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('L_CO_DCLR_CD')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[업체신고코드]
    for(let i = 0; i < baseInfoExcelVo.comCoDclrCdVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.comCoDclrCdVoList[i];
      validResult = this.formUtil.formValidMessage(coDclrCdForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[업체신고코드][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.comCoDclrCdVoList, '[업체신고코드]', 'coDclrCd');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.comCoVoList, 'tin', baseInfoExcelVo.comCoDclrCdVoList, 'tin', '[업체신고코드]');

    // 세관조직 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.orgnVoList == null || baseInfoExcelVo.orgnVoList.length === 0) {
      msg += '[세관조직] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('L_ORGN_CD')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[세관조직]
    for(let i = 0; i < baseInfoExcelVo.orgnVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.orgnVoList[i];
      validResult = this.formUtil.formValidMessage(cstmOrgnForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[세관조직][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.orgnVoList, '[세관조직]', 'orgnCd');

    // 세관직원 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.comEmpInfoVoList == null || baseInfoExcelVo.comEmpInfoVoList.length === 0) {
      msg += '[세관직원] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('L_CSTM_EMP_NO')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[세관직원]
    for(let i = 0; i < baseInfoExcelVo.comEmpInfoVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.comEmpInfoVoList[i];
      validResult = this.formUtil.formValidMessage(cstmEmpForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[세관직원][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.comEmpInfoVoList, '[세관직원]', 'pbsrNo');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.comEmpInfoVoList, 'orgnCd', '[세관직원]');


    // 창고 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.comWrhsVoList == null || baseInfoExcelVo.comWrhsVoList.length === 0) {
      msg += '[창고] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('L_WRHS')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[창고]
    for(let i = 0; i < baseInfoExcelVo.comWrhsVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.comWrhsVoList[i];
      validResult = this.formUtil.formValidMessage(whrsForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[창고][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.comWrhsVoList, '[창고]', 'coDclrCd');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.comCoVoList, 'tin', baseInfoExcelVo.comWrhsVoList, 'tin', '[창고]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.comWrhsVoList, 'jrsdOrgnCd', '[창고]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.comEmpInfoVoList, 'pbsrNo', baseInfoExcelVo.comWrhsVoList, 'jrsdPbsrNo', '[창고]');

    // 운송여정 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.trnpInryVoList == null || baseInfoExcelVo.trnpInryVoList.length === 0) {
      msg += '[운송여정] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('T_TRNP_INRY_LST')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[운송여정]
    for(let i = 0; i < baseInfoExcelVo.trnpInryVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.trnpInryVoList[i];
      validResult = this.formUtil.formValidMessage(trnpInryForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[운송여정][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.trnpInryVoList, '[운송여정]', 'trnpInryMgmtNo');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.trnpInryVoList, 'dprp', '[운송여정]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.trnpInryVoList, 'vlct1', '[운송여정]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.trnpInryVoList, 'vlct2', '[운송여정]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.trnpInryVoList, 'vlct3', '[운송여정]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.trnpInryVoList, 'vlct4', '[운송여정]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.trnpInryVoList, 'vlct5', '[운송여정]');
    // Reference exists yn
    msg += this.checkRefExists(baseInfoExcelVo.orgnVoList, 'orgnCd', baseInfoExcelVo.trnpInryVoList, 'arlc', '[운송여정]');

    // 환율 ///////////////////////
    // 최소한개이상 입력 체크
    if ( baseInfoExcelVo.fxrtVoList == null || baseInfoExcelVo.fxrtVoList.length === 0) {
      msg += '[환율] ' + this.localeService.messageformat('msg.03077', [this.localeService.translate('L_FXRT')]); // msg.03077: {0}를 적어도 하나 이상 입력해야 합니다.
    }
    // 오류검증[환율]
    for(let i = 0; i < baseInfoExcelVo.fxrtVoList.length; i++){
      tempBaseInfoExcelVo = baseInfoExcelVo.fxrtVoList[i];
      validResult = this.formUtil.formValidMessage(fxrtForm, tempBaseInfoExcelVo);
      if (validResult !== 'true') {
        msg += '[환율][No: '+ (i+1) +']';
        msg += validResult ;
      }
    }
    // key duplication check
    msg += this.checkKeyDuplicates(baseInfoExcelVo.fxrtVoList, '[환율]', 'currCd');

    return msg;
  }

  /**
   * 	@TODO 번역필요
   *  !== key값 중복입력여부 확인 ==!
   */
  private checkKeyDuplicates(src, tabName, keyName) {
    let msg = '';
    let value = '';
    let dupYn = false;
    for(let i = 0 ; i < src.length; i++){
      value = src[i][keyName];
      for( let j = i+1 ; j < src.length; j++ ){
        if(StringUtil.isNotBlank(value) && value === src[j][keyName]){
          msg += tabName + this.localeService.messageformat('msg.01376', [ '[No:'+ (i+1) +'] '+ value ]) + '<br/>'; // msg.01376: {0} 중복입니다. 확인하세요.
          dupYn = true;
          break;
        }
      }
      if(dupYn){
        break;
      }
    }
    return msg;
  }

  /**
   * 	@TODO 번역필요
   *  !== 레퍼런스 key값 존재여부 확인 ==!
   */
  private checkRefExists(parentList, parentKeyName, childList, childKeyName, tabName) {
    let msg = '';
    let value = '';
    let notExists = true;
    for(let i = 0 ; i < childList.length; i++){
      value = childList[i][childKeyName];
      for( let j = 0 ; j < parentList.length; j++ ){
        if(parentKeyName === 'orgnCd') {
          if(StringUtil.isBlank(value) || value === parentList[j]['orgnCd'] || value === parentList[j]['uprOrgnCd']){
            notExists = false;
            break;
          }
        }else{
            if(StringUtil.isBlank(value) || value === parentList[j][parentKeyName]){
              notExists = false;
              break;
            }
        }
      }
      if(notExists){
        msg += tabName + '[No: '+ (i+1) +'] '+ this.localeService.messageformat('msg.01801', [ this.getFieldLabel(childKeyName) +'('+ value +')' ]) + '<br/>'; // msg.01801: 존재하지 않는 {0}입니다.
      }
      notExists = true;
    }
    return msg;
  }

    /**
   * 	@TODO 번역필요
   *  !== 컬럼명 가져오기 (컬럼id로 화면에서 라벨값 획득하기) ==!
   */
  private getFieldLabel(currField) {
    let fieldLabel = $('label[for='+currField+']').first().text();

    if(StringUtil.isBlank(fieldLabel)){
      fieldLabel = $('label[for$=_'+currField+']').first().text();
    }

    fieldLabel = fieldLabel.replace('*', '');
    fieldLabel = fieldLabel.trim();
    return fieldLabel;
  }

  /**
   * 체험학습용 인증번호 요청
   */
  public click_CrtfNoRqst() {

    const crtfInfoForm: FormGroup = this.formUtil.getFormGroup(this.baseInfoExcelVo, this.baseInfoExcelVo.crtfInfoValid);

    const validResult = this.formUtil.formValidMessage(crtfInfoForm, this.baseInfoExcelVo);
    if (validResult !== 'true') {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
      return false;
    }

    this.comPopupService.createCrtfNoRqst(this.baseInfoExcelVo).subscribe(res => {

      if(res.excelCheckList !== null && res.excelCheckList.length > 0 && res.excelCheckList[0] !== 'success' ){ // 오류검증
        let errorList = '';

        for (let i = 0; i < res.excelCheckList.length; i++){
          errorList += this.localeService.messageformat(res.excelCheckList[i]) + '<br/>';
        }
        this.formUtil.modalMessage('warning', errorList, 'T_WARN');

      } else if(res.excelCheckList[0] === 'success'){ // 등록성공
        this.formUtil.modalMessage('info', res.excelCheckList[1], 'T_INFO');
      } else { // 기타오류
        this.formUtil.toastrMessage('warning', 'msg.00298', 'T_WARN');
      }
    });
    return true;
  }

  /**
   * 체험학습용 인증번호 요청
   */
  public click_resetData() {

    if ( this.baseInfoExcelVo.crtfNo === '' ) {
      const msg = this.localeService.messageformat('msg.00034',  ['(' + this.localeService.translate('L_CRTF_NO') + ')' ]);
      this.formUtil.modalMessage('warning', msg, 'T_CFRM_RSLT');
      return false;
    }

    this.comPopupService.resetData(this.baseInfoExcelVo).subscribe(res => {

      if(res.excelCheckList !== null && res.excelCheckList.length > 0 && res.excelCheckList[0] !== 'success' ){ // 오류검증
        let errorList = '';

        for (let i = 0; i < res.excelCheckList.length; i++){
          errorList += this.localeService.messageformat(res.excelCheckList[i]) + '<br/>';
        }
        this.formUtil.modalMessage('warning', errorList, 'T_WARN');

      } else if(res.excelCheckList[0] === 'success'){ // 초기화성공
        this.formUtil.modalMessage('info', 'msg.00304', 'T_INFO');
      } else { // 기타오류
        this.formUtil.toastrMessage('warning', 'msg.00298', 'T_WARN');
      }
    });
    return true;
  }

}
