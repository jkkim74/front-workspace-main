import { Component, HostListener, Injectable, OnInit, ViewChild } from '@angular/core';
import { ArrayUtil, CmmCodeService, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmLocaleService, DateUtil, FileVo, FormUtil, ObjectUtil, WijmoUtil } from 'cmm-lib';
import { ToastrService } from 'ngx-toastr';
import { PotSymtMemberVo } from '../model/pot-symt-member-vo';
import { FormGroup } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ArpMemberService } from '../service/arp-member.service';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import * as wjcCore from '@grapecity/wijmo';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { ComInsrVo } from '../model/com-insr-vo';
import { WijmoDateinputComponent } from 'com-lib';
import { PotMbmtMemberVo } from '../model/pot-mbmt-member-vo';

@Injectable()
export class MemberModResolveService {
  constructor(
    private comCodeService?: CmmCodeService    
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return  Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0068')
    ]);
  }
}

@Component({
  selector: 'member-mod',
  templateUrl: './member-mod.component.html',
  styleUrls: ['./member-mod.component.css']
})
export class MemberModComponent implements OnInit{
  public detlVo: PotMbmtMemberVo = new PotMbmtMemberVo();
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public checkedDup = false; // 중복 체크 완료 여부

  public insrList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('fileUploader2') uploader2: CmmFileMultiUploadComponent;

  public loginUserInfoVo: LoginUserInfoVo;

  public wijmoDateinputComponent = WijmoDateinputComponent;
  public pot0067DataMap;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmFileService: CmmFileService,
    private arpMemberService: ArpMemberService,
    private cmmLoginService: CmmLoginService,
  ) {
    this.loginUserInfoVo = this.cmmLoginService.loginUserInfoVo;
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.userIdReadOnly = false;
    this.detlVo = new PotMbmtMemberVo(); // 입력폼 초기화
    this.detlVo.userId = this.loginUserInfoVo.userId;
    this.pot0067DataMap = WijmoUtil.buildDataMap('POT_0067', 'CODELABEL', 'select');
    this.detlForm = this.formUtil.getFormGroup(this.detlVo, this.detlVo.inputValid);
    this.selectDetail();
  }



  /**
   * 상세 내용 조회
   */
  private selectDetail(): void {
    this.arpMemberService.selectMember(this.detlVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        this.detlVo = res.resultVo;
        if(this.detlVo.widrwDt.length>0){
          this.detlVo.widrwDt = DateUtil.formatDate(new Date(this.detlVo.widrwDt));
        }
        this.selectFileInfo(this.detlVo.mbspProfAtchFileId, this.uploader);
        this.selectFileInfo(this.detlVo.insrProfAtchFileId, this.uploader2);

        this.selectInsrsList(this.detlVo.userId);

      } else {
        this.formUtil.modalMessage('warning', 'msg.01867', 'T_CFRM_RSLT');
        this.detlVo = new PotMbmtMemberVo();
      }
    });
  }

    /**
   * 첨부파일 조회
   */
  private selectFileInfo(atchFileId: string, uploader:CmmFileBaseComponent): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        uploader.setDownloader(fileList);
      });
    } else {
      uploader.setDownloader(fileList);
    }
  }

  private selectInsrsList(userId: string){
    this.arpMemberService.selectInsrList(userId).subscribe(res => {
      this.insrList = new wjcCore.CollectionView(ArrayUtil.fill(res.resultList, 'chkSel', false)); // 조회결과 Grid세팅
      console.debug('res='+res);
    });
  }

  /**
   * 비밀번호 유효성 체크 
   */
  public pwdValidation(pwdChngVo: PotMbmtMemberVo){
    // 입력된 신규비밀번호가 일치하지 않습니다.
    if(pwdChngVo.pwd1 !== pwdChngVo.pwd2){
      this.formUtil.modalMessage('warning', 'msg.00097', 'T_CFRM_RSLT'); 
      return false;
    }

    // 비밀번호에 아이디가 포함되었습니다.
    if(pwdChngVo.pwd1.indexOf(pwdChngVo.userId) > -1){
      this.formUtil.modalMessage('warning', 'msg.00044', 'T_CFRM_RSLT'); 
      return false;
    }
/*
    // 숫자, 대문자, 소문자, 특수문자 조합으로 8~15자리를 사용해야 합니다.  // 이 부분은 회원 가입할 때만 처리하는 걸로?
    if(pwdChngVo.pwd1 && pwdChngVo.pwd1 === pwdChngVo.pwd2){
      if(!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#\$%\^&\*]).{8,15}$/.test(pwdChngVo.pwd1)){
        this.formUtil.modalMessage('warning', 'msg.00041', 'T_CFRM_RSLT'); 
        return false;
      }
    }
*/
    // 같은 문자를 4번 이상 사용하실 수 없습니다.
    if(/(\w)\1\1\1/.test(pwdChngVo.pwd1)){
      this.formUtil.modalMessage('warning', 'msg.00043', 'T_CFRM_RSLT'); 
      return false;
    }
    return true;
  }


  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent): void {
    // 팝업 창에서 전송한 데이터 수신
    console.log('event.data=' + event.data);
    const result = event.data;
    this.detlVo.zipCode = result.zipNo;
    this.detlVo.roadNoAddr = result.roadAddrPart1 + result.roadAddrPart2;
    this.detlVo.lotNoAddr = result.jibunAddr;
    this.detlVo.dtlAddr = result.addrDetail;
  }
  click_searchAddr() {
    window.open("/arp/jsp/jusoPopup", "jusoPopup", "scrollbars=yes,width=600,height=400");
  }
  
  click_Update() {
    const validResult = this.formUtil.formValidMessage(this.detlForm, this.detlVo);
    if (validResult === 'true') {
      this.detlVo.fileList = this.uploader.uploadedFilesObj;
      this.detlVo.fileList2 = this.uploader2.uploadedFilesObj;
      const isPwdChng = this.detlVo.pwd1.length+this.detlVo.pwd2.length;
      if(isPwdChng>0 && this.pwdValidation(this.detlVo)){// 유효성 체크 후
        this.arpMemberService.updateMember(this.detlVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.selectDetail();
        });
      }else{
        this.arpMemberService.updateMember(this.detlVo).subscribe(res => {
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
          this.selectDetail();
        });
      }
    } else {
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public click_insertEditRow(editList: wjcCore.CollectionView, type: string){
    let addItem;
    switch (type){
      case 'insr' :
        addItem = new ComInsrVo();
        break;
    }
    editList.beginUpdate();
    editList.addNew(addItem, true);
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }

  /**
   * row Delete Button Event
   */
  public click_deleteEditRow(editList: wjcCore.CollectionView, type: string){
    editList.beginUpdate();
    switch (type){
      case 'insr' :
        for(let i = editList.items.length-1; i>=0; i--){
          const item: ComInsrVo = editList.items[i];
          if(item.chkSel) editList.remove(item);
        }
        break;
    }
    
    editList.endUpdate(); // 변경된 itemList를 그리드에 반영
  }  

  public click_applyAll(editList: wjcCore.CollectionView, type: string){
    if(editList.items.length==0){
      this.arpMemberService.applyDeleteAll(this.detlVo.userId, type).subscribe(res => {
        if(res.result === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    }else{
      ArrayUtil.fill(editList.items, 'userId', this.detlVo.userId);
      this.arpMemberService.applyAll(editList.items, type).subscribe(res => {
        if(res.result === 'success'){
          this.formUtil.toastrMessage('info', 'msg.00085', 'T_INFO');
        }
      });
    }
  }

    /**
   * Grid initailize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid, type: string){
    let gridLayout = [];
    switch (type){
      case 'insr' :
        gridLayout = [
          {header: '', binding: 'chkSel', width: 40},
          {header: 'L_INSR_NM', binding: 'insrCd',     width: '*', align: 'left', dataMap: WijmoUtil.buildDataMap('POT_0067', 'CODELABEL'), cssClass: 'wijmo-cell-edit'},
          {header: 'L_VALD_STRT_DT', binding: 'valdStrYmd',   width: 100, align: 'center'},
          {header: 'L_VALD_END_DT', binding: 'valdEndYmd',   width: 100, align: 'center', format:'n0'},
        ];
        break;
    }
    WijmoUtil.setGridHeader(flexGrid);
  }
}
