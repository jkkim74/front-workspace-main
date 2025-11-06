import { Component, OnInit, Input, ElementRef, SimpleChanges } from '@angular/core';
import { StringUtil } from '../../utils/StringUtil';

@Component({
  selector: 'cmm-label',
  templateUrl: './cmm-label.component.html',
  styleUrls: ['./cmm-label.component.css'],
  host: {
    'style': 'display: block; width: 100%;'
  }
})
export class CmmLabelComponent implements OnInit {
  @Input() public for = 'cmmLabel';
  @Input() public label = '';
  @Input() public addLabel = '';
  @Input() public required = false;
  @Input() public tooltip = '';
  @Input() public color = '';
  public labelHeight = 19.69;

  constructor(
    public elRef: ElementRef
  ) { }

  ngOnInit() {
    if(StringUtil.isBlank(this.color) && StringUtil.isNotBlank(this.tooltip)){
      this.color = 'red';
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    /*if(changes.hasOwnProperty('addLabel')){
      
    }*/
  }

}
