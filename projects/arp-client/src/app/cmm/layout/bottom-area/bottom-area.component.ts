import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'cmm-bottom-area',
  templateUrl: './bottom-area.component.html',
  styleUrls: ['./bottom-area.component.css']
})
export class BottomAreaComponent implements OnInit {
  public thisYear: number = new Date().getFullYear();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) { }

  ngOnInit() {
  }

  public enter(url: string) {
    this.router.navigate([url], { relativeTo: this.route });
  }

}
