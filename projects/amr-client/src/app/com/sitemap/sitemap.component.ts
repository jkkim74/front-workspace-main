import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ArrayUtil, CmmBase, CmmCodeService, CmmLocaleService, FormUtil, ObjectUtil, PageHeaderVo } from 'cmm-lib';
import * as wjcNav from '@grapecity/wijmo.nav';
import { PotSysMenuVo } from '../../pot/ptmt/auth/model/pot-sys-menu-vo';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { PotSysMenuService } from '../../pot/ptmt/auth/service/pot-sys-menu.service';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'sitemap',
  templateUrl: './sitemap.component.html',
  styleUrls: ['./sitemap.component.css']
})
export class SitemapComponent extends CmmBase {
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  public searchVo: PotSysMenuVo = new PotSysMenuVo();
  private formUtil: FormUtil;
  public searchForm: FormGroup;
  public detlVo: PotSysMenuVo = new PotSysMenuVo();
  private insertedMenuSrno = '';

  public treeSource = [];

  @ViewChild('treeView') private treeView: wjcNav.TreeView;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potSysMenuService: PotSysMenuService,
    private router: Router,
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit(): void {
    this.pageHeader.title = "사이트맵";
    this.pageHeader.topMenuNm = "메인";
    this.pageHeader.nav2 = "사이트맵";
    this.pageHeader.scrnId = this.scrnId;
    this.searchForm = this.formUtil.getFormGroup(this.searchVo, this.searchVo.searchMenuValid);
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset();
    });
  }

  public click_Reset(){
    this.searchVo = new PotSysMenuVo();
    this.searchVo.appClsfCd = 'AMR';

    this.treeSource = [];
    this.detlVo = new PotSysMenuVo();


    this.click_Search();
  }

  public click_Search(){
    const validResult = this.formUtil.formValidMessage(this.searchForm, this.searchVo);
    if(validResult === 'true'){
      this.potSysMenuService_selectSitemapMenuList();
    }else{
      this.formUtil.modalMessage('warning', validResult, 'T_CFRM_RSLT');
    }
  }

  public potSysMenuService_selectSitemapMenuList() {
    this.potSysMenuService.selectSitemapMenuList(this.searchVo).subscribe(res => {
      if (ArrayUtil.isNotEmpty(res.resultList)) {
        this.treeSource = ArrayUtil.arrayToTree(res.resultList, { parentProperty: 'uprMenuSrno', customID: 'menuSrno' });
      } else {
        this.treeSource = [];
      }
      this.detlVo = new PotSysMenuVo();
    });
  }

  public treeLoadedItems(e){
    if(this.insertedMenuSrno!==''){
      this.treeView.selectedItem = this.findItem(this.treeSource, this.insertedMenuSrno);
    }
    this.insertedMenuSrno = '';
  }

  private findItem(items, text) {
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (item.menuSrno == text) {
            return item;
        }
        if (item.children) {
            item = this.findItem(item.children, text);
            if (item) {
                return item;
            }
        }
    }
    return null; //  not found
  }

  public navTo() {
    const url = this.treeView.selectedItem.acesUrl;
    console.log(url);
    if(url != ''){
      this.router.navigate([url]);
    }
  }

}
