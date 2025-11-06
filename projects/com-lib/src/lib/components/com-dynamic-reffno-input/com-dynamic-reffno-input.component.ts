import { Component, Input } from '@angular/core';

@Component({
  selector: 'com-dynamic-reffno-input',
  templateUrl: './com-dynamic-reffno-input.component.html',
  styleUrls: ['./com-dynamic-reffno-input.component.css']
})
export class ComDynamicReffNoInputComponent {

  @Input()
  public item: any;

  @Input()
  public control: any;

  public click_reffNo(item: any) {
    item.value = 'H0000-2023-DAU-000004-E';
  }

}
