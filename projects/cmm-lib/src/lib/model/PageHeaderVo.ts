export class PageHeaderVo {
  public title: string;
  public scrnId: string;
  public topMenuNm: string;
  public topMenuUrl: string;
  public nav1: string;
  public nav2: string;
  public pageGuide: Array<any>;

  constructor(){
    this.title = 'Page Title';
    this.scrnId = '';
    this.topMenuNm = '';
    this.topMenuUrl = '';
    this.nav1 = '';
    this.nav2 = '';
    this.pageGuide = [];
  }
}
