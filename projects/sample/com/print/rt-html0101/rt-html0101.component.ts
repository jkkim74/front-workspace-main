import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CmmCodeVo } from 'cmm-lib';
import { CmmCodeService } from 'cmm-lib';
import { CmmPrintBase } from 'cmm-lib';

@Component({
  selector: 'rt-html0101',
  templateUrl: './rt-html0101.component.html',
  styleUrls: ['./rt-html0101.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtHtml0101Component extends CmmPrintBase implements OnInit {
  /** Sample Vo */
  public searchVo: CmmCodeVo = new CmmCodeVo();
  public codeList: Array<any> = [];

  constructor(
    private cmmCodeService: CmmCodeService
  ) { 
    super();
  }

  ngOnInit() {
    setTimeout(()=>{ // 시작과 동시에 조회를 할 시에는 setTimeout으로 연결을 끊고 진행
      this.cmmCodeService_selectListCode(0); // 목록 조회
    }, 100);
  }

  /**
   * cmmCodeService.selectListCode
   * 서비스호출 메소드는 [서비스명_메소드명]으로 명명한다.
   */
  public cmmCodeService_selectListCode(pageIndex: number){
    this.searchVo.pageIndex = pageIndex;
    this.searchVo.pageUnit = 100;
    this.cmmCodeService.selectListCode(this.searchVo).subscribe(res => {
      if(res.resultList.length > 0){
        this.codeList = this.getListOfList(res.resultList, 20); // 조회결과 Grid세팅
      }else{
        // this.toastr.info('조회된 데이터가 없습니다.', 'INFO');
      }
      this.outputEvent.emit('LOADED');
    });
  }

  public getListOfList(sourceList:any, cnt:number){
    const resultList: Array<any> = [];
    let itemList: Array<any> = [];
    for(let i = 0; i<sourceList.length; i++){
      itemList.push(sourceList[i]);
      if(i > 0 && (i+1) % cnt === 0){
        resultList.push(itemList);
        itemList = [];
      }
    }
    return resultList;
  }

}
