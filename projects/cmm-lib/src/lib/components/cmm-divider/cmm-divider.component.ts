import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'cmm-divider',
  templateUrl: './cmm-divider.component.html',
  styleUrls: ['./cmm-divider.component.css']
})
export class CmmDividerComponent implements OnInit {

  @Input() public inset = false;
  @Input() public vertical = false;
  @Input() public color = 'info';
  @Input() public width = '2';
  @Input() public style = 'dotted'; // solid, dashed, dotted
  @Input() public label = '';

  constructor() { }

  ngOnInit(): void {
    if(this.color === 'info'){
      this.color = '#40add6';
    }else if(this.color === 'warning'){
      this.color = '#f19437';
    }else if(this.color === 'danger'){
      this.color = '#d83f36';
    }else if(this.color === 'success'){
      this.color = '#18897d';
    }
  }

}
