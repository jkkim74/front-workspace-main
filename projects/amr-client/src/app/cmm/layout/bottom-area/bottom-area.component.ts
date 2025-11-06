import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'cmm-bottom-area',
  templateUrl: './bottom-area.component.html',
  styleUrls: ['./bottom-area.component.css']
})
export class BottomAreaComponent implements OnInit {
  public thisYear: number = new Date().getFullYear();

  constructor() { }

  ngOnInit() {
  }

}
