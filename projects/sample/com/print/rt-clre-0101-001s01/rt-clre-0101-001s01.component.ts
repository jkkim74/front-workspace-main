import { AfterViewInit, Component, OnInit, ViewEncapsulation } from '@angular/core';
import { DateUtil, EncodeUtil } from 'cmm-lib';
import { CmmPrintBase } from 'cmm-lib';

@Component({
  selector: 'app-rt-clre-0101-001s01',
  templateUrl: './rt-clre-0101-001s01.component.html',
  styleUrls: ['./rt-clre-0101-001s01.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class RtClre0101001s01Component extends CmmPrintBase implements OnInit, AfterViewInit {

  /** List */
  public lnList = [
    {lnNo: '1'},
    {lnNo: '2'},
    {lnNo: '3'}
  ];
  public dateStyle = {};
  public printData:any = {};
  // public qrText = 'http://www.cupia-cis.kro.kr/ept/pbls?';

  constructor() {
    super();
  }

  ngOnInit() {
    this.printData.currentTime = DateUtil.getTime('24s');
    this.dateStyle = {
      'color': 'blue',
      'font-size': '9px',
      'background-color': 'yellow'
    };
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.dataBind();
    });
  }

  private dataBind(){
    console.log('printParam', this.printParam);
    this.outputEvent.emit('LOADED');
  }

  public override published(pblsNo: String):void{
    const param = 'pblsNo=' + pblsNo + '&title=L_SAD';
    this.qrText += EncodeUtil.stringToBase64(param); // URL암호화
  }

}
