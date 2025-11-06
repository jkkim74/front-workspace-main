import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { tap } from 'rxjs/operators';
import { CmmSpinnerService } from '../../services/cmm-spinner.service';
import { ProgressInf } from '../../model/progress-inf';

@Component({
  selector: 'cmm-loading-spinner',
  templateUrl: './cmm-loading-spinner.component.html',
  styleUrls: ['./cmm-loading-spinner.component.css']
})
export class CmmLoadingSpinnerComponent implements OnInit {

  public loading: boolean = false;
  public prog: ProgressInf = {label: '', val: 0};

  constructor(
    private spinner: CmmSpinnerService
  ) {
    this.spinner.getLoading$().pipe(
      tap(l => {
        // console.log(`current spinner status: ${l}`);
      })
    ).subscribe(l => {
      this.loading = l;
    });

    this.spinner.progState.subscribe((prog: ProgressInf)=>{
      this.prog = prog;
    });
  }

  ngOnInit() {

  }

}
