import { Component, ElementRef, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmBase } from 'cmm-lib';

@Component({
  selector: 'smp-etc006',
  templateUrl: './smp-etc006.component.html',
  styleUrls: ['./smp-etc006.component.css']
})
export class SmpEtc006Component extends CmmBase implements OnInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;
  public timeList: Array<any> = [];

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
    this.pageHeader.title = 'Timeline';
    this.pageHeader.scrnId = this.scrnId;

    this.timeList = [
      {timeTp:'TimeLabel', actTp: 'DC', timeDt: '01/01/2018', timeTitle: '신고서제출', timeCn: ''},
      {timeTp:'TimeItem', actTp: 'DC', timeDt: '01/01/2018 12:00', timeTitle: 'Jonathan Burke Jr.', timeCn: '신고서를 제출하였습니다.'},
      {timeTp:'TimeItem', actTp: 'PB', timeDt: '01/01/2018 13:10', timeTitle: 'Sarah Ross', timeCn: '신고서 접수되었습니다.'},
      {timeTp:'TimeLabel', actTp: 'DC', timeDt: '02/01/2018', timeTitle: '가격신고서제출', timeCn: ''},
      {timeTp:'TimeItem', actTp: 'DC', timeDt: '02/01/2018 09:30', timeTitle: 'Jonathan Burke Jr.', timeCn: '가격신고서를 제출하였습니다.'},
      {timeTp:'TimeItem', actTp: 'PB', timeDt: '02/01/2018 10:00', timeTitle: 'Sarah Ross', timeCn: '확인하였습니다.'},
      {timeTp:'TimeLabel', actTp: 'PB', timeDt: '03/01/2018', timeTitle: '신고서승인', timeCn: ''},
      {timeTp:'TimeItem', actTp: 'PB', timeDt: '04/01/2018 12:13', timeTitle: 'Sarah Ross', timeCn: '승인처리 되었습니다.'},
      {timeTp:'TimeItem', actTp: 'DC', timeDt: '04/01/2018 15:00', timeTitle: 'Jonathan Burke Jr.', timeCn: '감사합니다.'},
      {timeTp:'TimeItem', actTp: 'PB', timeDt: '04/01/2018 17:00', timeTitle: 'Sarah Ross', timeCn: '5일까지 세금 납입 해주세요.'},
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

}
