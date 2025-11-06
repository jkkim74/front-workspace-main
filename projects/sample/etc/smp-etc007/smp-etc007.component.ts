import { Component, ElementRef, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Component({
  selector: 'smp-etc007',
  templateUrl: './smp-etc007.component.html',
  styleUrls: ['./smp-etc007.component.css']
})
export class SmpEtc007Component extends CmmBase implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public answList: Array<any> = [];
  public answCn = '';
  public commentList: Array<any> = [];
  public answState = 'regist';
  public isRegistered = false; // 답글 및 댓글은 본문 상태가 등록상태가 아닌 경우 진행

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = '답글 및 댓글';
    this.pageHeader.scrnId = this.scrnId;

    this.answList = [
      {anpnId:'Jonathan Burke Jr.', answDt: '01/01/2018 12:00', answCn: 'Lorem ipsum represents a long-held tradition for designers, typographers and the like. Some people hate it and argue for its demise.'},
      {anpnId:'Sarah Ross',         answDt: '01/01/2018 13:10', answCn: 'but others ignore the hate as they create awesome tools to help create filler text for everyone from bacon lovers to Charlie Sheen fans.'},
      // {anpnId:'Adam Jones',         answDt: '02/01/2018 09:30', answCn: 'Etsy doostang zoodles disqus groupon greplin oooj voxy zoodles'},
      {anpnId:'Jay White',          answDt: '02/01/2018 10:00', answCn: 'weebly ning heekya handango imeem plugg dopplr jibjab, movity jajah plickers sifteo edmodo ifttt zimbra.'},
      // {anpnId:'Jonathan Burke Jr.', answDt: '04/01/2018 12:13', answCn: 'El snort testosterone trophy driving gloves handsome'},
      // {anpnId:'Sarah Ross',         answDt: '04/01/2018 15:00', answCn: 'B.S. in Computer Science from the University of Tennessee at Knoxville'},
      {anpnId:'Adam Jones',         answDt: '04/01/2018 17:00', answCn: 'Take me to your leader! Switzerland is small and neutral! We are more like Germany, ambitious and misunderstood!'}
    ];

    this.commentList = [
      {user: 'Sarah Young', time: '04/06/2018', comment: 'Lorem ipsum represents a long-held tradition for designers, typographers and the like. Some people hate it and argue for its demise'},
      {user: 'Jay White', time: '04/06/2018', comment: 'Take me to your leader! Switzerland is small and neutral! We are more like Germany, ambitious and misunderstood!'}
    ];

    this.click_Reset(); // 검색조건 초기화
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){

  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){

  }

  public click_answRegist(){

  }

  public click_answUpdate(){

  }

}
