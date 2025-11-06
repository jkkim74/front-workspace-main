import { Component, OnInit, ElementRef, AfterViewInit, ViewChild, OnDestroy } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToastrService } from 'ngx-toastr';
import { ImageViewerComponent } from 'cmm-lib';
import findIndex from 'lodash/findIndex';

import { CmmLocaleService, LocaleConstants } from 'cmm-lib';
import { CmmFileService } from 'cmm-lib';
import { FileVo } from 'cmm-lib';
import { ComCntrScnImgeVo } from '../../model/com-cntr-scn-imge-vo';
import { ComPopupService } from '../../services/com-popup.service';

declare var $: any;

/**
 *
 * !==스캔이미지 팝업==!
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-cntr-scn-imge-popup',
  templateUrl: './com-cntr-scn-imge-popup.component.html',
  styleUrls: ['./com-cntr-scn-imge-popup.component.css']
})
export class ComCntrScnImgePopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';

  /** inputParameter */
  public cntrNo: any;
  public cntrScnVo:ComCntrScnImgeVo = new ComCntrScnImgeVo();
  public selectedRcpnDttm = '';
  public selectedSlickRcpnDttm = '';
  public selectedPicture = {};
  public selectedAtchFileId = '';
  
  public srcImage: string = '';
  public comCntrScnImgeList: Array<ComCntrScnImgeVo> = [];
  public imgItems: Array<FileVo> = [];
  private msg: string = '';
  @ViewChild('imageViewer') imageViewer!: ImageViewerComponent;

  public viewConfig = {
    btnClass: 'default', // The CSS class(es) that will apply to the buttons
    zoomFactor: 0.1, // The amount that the scale will be increased by
    containerBackgroundColor: '#e4dede', // The color to use for the background. This can provided in hex, or rgb(a).
    primaryColor: '', // Color to use for all buttons image.
    wheelZoom: true, // If true, the mouse wheel can be used to zoom in
    allowFullscreen: true, // If true, the fullscreen button will be shown, allowing the user to enter fullscreen mode
    allowKeyboardNavigation: false, // If true, the left / right arrow keys can be used for navigation
    btnIcons: { // The icon classes that will apply to the buttons. By default, font-awesome is used.
      zoomIn: 'fa fa-plus',
      zoomOut: 'fa fa-minus',
      rotateClockwise: 'fa fa-repeat',
      rotateCounterClockwise: 'fa fa-undo',
      next: 'fa fa-arrow-right',
      prev: 'fa fa-arrow-left',
      fullscreen: 'fa fa-arrows-alt',
    },
    btnShow: {
      zoomIn: true,
      zoomOut: true,
      rotateClockwise: true,
      rotateCounterClockwise: true,
      next: false,
      prev: false
    }
  };

  public slideConfig = {
    "slidesToShow": 4, // 한 화면에 보여질 컨텐츠 수
    "slidesToScroll": 1, // 스크롤 한번에 움직일 컨텐츠 수
    "infinite": false, // 무한반복 옵션: 무한반복의 경우, 뒤로 추가되는 라벨이 translate 되지 않음
    "speed": 900, // 다음 버튼 클릭시 속도
    "touchMove": false,
    "arrows": true, // 화살표 표시 여부
    "autoplay": false, // 자동 스크롤 여부
    "autoplaySpeed": 10000, // 자동 스크롤 속도
    "dots": false,
    "dotsClass": "slick-dots", // 하단 페이지네이션 css class
    "draggable": false // 드래그 가능여부
  };

  constructor(
    private toastr: ToastrService,
    private bsModalRef: BsModalRef,
    private localeService: CmmLocaleService,
    private comPopupService: ComPopupService,
    private cmmFileService: CmmFileService,
    private elRef: ElementRef
  ) {
    
  }

  ngOnInit() {
    this.title = this.localeService.translate('L_CNTR_NO') + ' : ' + this.cntrNo;
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.doSearch(); // 화면 시작시 조회 한다.
  }

  ngAfterViewInit() {
  }

  /**
   * Popup Closed
   */
  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * 스캔 이미지 목록 조회
   */
  public doSearch(){
    const comCntrScnImgeVo:ComCntrScnImgeVo = new ComCntrScnImgeVo();
    comCntrScnImgeVo.cntrNo = this.cntrNo;
    this.comPopupService.selectComCntrScnImgeList(comCntrScnImgeVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.comCntrScnImgeList = res.resultList;
        if(this.selectedRcpnDttm===''){ // 만약 선택된 날짜가 없다면 첫번째 날짜를 선택함
          this.click_rcpnDttm(this.comCntrScnImgeList[0].rcpnDttm, this.comCntrScnImgeList[0].atchFileId, this.comCntrScnImgeList[0].cntrScnUrl);
        }
      }else{
        this.toastr.info(this.localeService.messageformat('msg.00001'), this.localeService.translate('T_INFO'));
        $('#msg').text(this.msg);
      }
    });
  }

  /**
   * 좌측 등록일자 선택
   */
  public click_rcpnDttm(rcpnDttm: string, atchFileId: string, cntrScnUrl: string){
    $('#msg').text('');
    this.cntrScnVo.cntrScnUrl = cntrScnUrl;
    
    if(this.selectedRcpnDttm !== rcpnDttm || this.selectedAtchFileId !== atchFileId){
      this.cmmFileService.selectFiles(atchFileId).subscribe(res=>{
        this.selectedSlickRcpnDttm = this.selectedRcpnDttm.replace('/', '_').replace('/', '_');
        const resItems = res.result;
        for(let i = this.imgItems.length; i>=0; i--){
          this.imgItems.pop();
        }

        for(let i = 0; i<resItems.length; i++){
          const item = resItems[i];
          const fileVo = <FileVo> item;
          this.imgItems.push(fileVo);
        }
        this.selectedRcpnDttm = rcpnDttm;
        this.selectedAtchFileId = atchFileId;
        if(this.imgItems.length > 0){
          this.click_Picture(this.imgItems[0].atchFileId, this.imgItems[0].atchFileSrno);
        }else{
          this.srcImage = LocaleConstants.contextRoot+'/angular/assets/img/no-image.gif';
          $('#msg').text(this.msg);
        }
      });
    }
  }

  /**
   * 슬라이드 클릭
   */
  public click_Picture(atchFileId: string, atchFileSrno: number){
    const idx = findIndex(this.imgItems, {'atchFileId': atchFileId, 'atchFileSrno': atchFileSrno});
    const result = this.imgItems[idx];
    
    this.srcImage = LocaleConstants.contextRoot+'/'+'cmm/imgView.do?atchFileId='+result.atchFileId+'&atchFileSrno='+result.atchFileSrno;
    this.imageViewer.reset();
    $('div[id^="slick-slide"]').removeClass('active');
    $(`div[id="slick-slide${idx}"]`).addClass('active');
    this.selectedPicture['atchFileId'] = atchFileId;
    this.selectedPicture['atchFileSrno'] = atchFileSrno;
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any){
    this.bsModalRef.hide();
  }
}
