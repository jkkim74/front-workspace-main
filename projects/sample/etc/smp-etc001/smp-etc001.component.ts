import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';

import { CmmBase, PageHeaderVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { SlickCarouselComponent } from 'ngx-slick-carousel';

@Component({
  selector: 'smp-etc001',
  templateUrl: './smp-etc001.component.html',
  styleUrls: ['./smp-etc001.component.css']
})
export class SmpEtc001Component extends CmmBase implements OnInit, AfterViewInit {

  public pageHeader: PageHeaderVo = new PageHeaderVo();
  private formUtil: FormUtil;

  public imgUrl: Array<any> = [
    `assets/img/flag/AD.png`,
    `assets/img/flag/AE.png`,
    `assets/img/flag/AF.png`,
    `assets/img/flag/AG.png`
  ];

  public slides: Array<any> = [];
  public selectedSlide = {image: '', text: ''};

  public slides2: Array<any> = [];
  public selectedSlide2 = {image: '', title: '', date: '', content: '', link: ''};

  public slideConfig = {
    "slidesToShow": 1, // 한 화면에 보여질 컨텐츠 수
    "slidesToScroll": 1, // 스크롤 한번에 움직일 컨텐츠 수
    "infinite": true, // 무한반복 옵션: 무한반복의 경우, 뒤로 추가되는 라벨이 translate 되지 않음
    "speed": 900, // 다음 버튼 클릭시 속도
    "touchMove": false,
    "arrows": true, // 화살표 표시 여부
    "autoplay": false, // 자동 스크롤 여부
    "autoplaySpeed": 10000, // 자동 스크롤 속도
    "dots": false,
    "dotsClass": "slick-dots", // 하단 페이지네이션 css class
    "draggable": false, // 드래그 가능여부
  };

  @ViewChild('slickModal') private slickModal!: SlickCarouselComponent;
  @ViewChild('secondModal') private secondModal!: SlickCarouselComponent;

  constructor(
    private toastr: ToastrService, // Simple Message
    private localeService: CmmLocaleService, // 다국어 처리
    private modalService: BsModalService, // 모달 메세지
    public elRef: ElementRef
  ) {
    super(elRef);
    this.formUtil = new FormUtil(toastr, localeService, modalService);

    for (let i = 0; i < 4; i++) {
      this.addSlide();
    }
    this.secondSlideAdd();
  }

  /**
   * Screen Initialize : 초기값 설정
   */
  ngOnInit() {
    this.pageHeader.title = 'Slide';
    this.pageHeader.scrnId = this.scrnId;
  }

  ngAfterViewInit(): void {
    setTimeout(()=>{
      this.click_Reset(); // 검색조건 초기화
    });
  }

  /* Carousel */
  private addSlide() {
    const i = this.slides.length;
    this.slides.push({
      image: this.imgUrl[i],
      text: `${['Dummy ', 'Dummy ', 'Dummy ', 'Dummy '][this.slides.length % 4]}
            ${['text 0', 'text 1', 'text 2', 'text 3'][this.slides.length % 4]}`
    });
  }

  public event_slideChange(event){
    console.log(event);
    this.selectedSlide = this.slides[event.currentSlide];
  }

  /**
   * grid Initialize : 그리드 초기화
   */
  public secondSlideAdd(){
    const content1 = 'Cameroon (French: Cameroun), officially the Republic of Cameroon (French: République du Cameroun), is a country in Central Africa.';
    const content2 = 'It is bordered by Nigeria to the west; Chad to the northeast; the Central African Republic to the east; and Equatorial Guinea, Gabon and the Republic of the Congo to the south.';
    const content3 = 'Cameroon\'s coastline lies on the Bight of Biafra, part of the Gulf of Guinea and the Atlantic Ocean.';
    const content4 = 'French and English are the official languages of Cameroon';

    this.slides2 = [
      {image: this.imgUrl[0], title: 'Cameroon', date: '21/01/2018', content: content1, link: 'link1'},
      {image: this.imgUrl[1], title: 'Location', date: '12/02/2018', content: content2, link: 'link2'},
      {image: this.imgUrl[2], title: 'Introduce', date: '15/03/2018', content: content3, link: 'link3'},
      {image: this.imgUrl[3], title: 'Language', date: '02/04/2018', content: content4, link: 'link4'}
    ];
  }

  /**
   * Search Form Initialize : 조회영역 초기화
   */
  public click_Reset(){
    this.slickModal.slickGoTo(0);
    this.selectedSlide = this.slides[0];

    this.secondModal.slickGoTo(0);
    this.selectedSlide2 = this.slides2[0];
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search(){

  }

  /**
   * Slide Link Click
   */
  public click_Link(link: string){
    this.toastr.info(`Slide link call : [${link}]`, 'LINK');
  }

  public event_slide2Change(event){
    this.selectedSlide2 = this.slides2[event.currentSlide]; // index를 event로 받음
  }

}
