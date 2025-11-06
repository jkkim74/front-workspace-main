import { ChangeDetectorRef, Component, ElementRef, Injectable, OnInit, Pipe, ViewChild } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { CmmCodeService, CmmFileMultiUploadArpComponent, CmmFileService, CmmLocaleService, CmmPagingComponent, DateUtil, FormUtil, ObjectUtil, PageHeaderVo, PipeUtil, StringUtil } from 'cmm-lib';
import { LoginVo } from '../../cmm/model/LoginVo';
import { PotRtmtMkrVo } from 'projects/amr-client/src/app/pot/rtmt/mkr/model/pot-rtmt-mkr-vo';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { LoginUserInfoVo } from '../../cmm/model/login-user-info-vo';
import { FormGroup } from '@angular/forms';
import * as wjcCore from '@grapecity/wijmo';
import SignaturePad from 'signature_pad';
import { CmmLoginService } from '../../cmm/services/cmm-login.service';
import { ToastrService } from 'ngx-toastr';
import { PotMbmtMemberService } from '../service/pot-mbmt-member.service';
import { PotRtmtTrngService } from '../service/pot-rtmt-trng.service';
import { PotRtmtReceService } from '../service/pot-rtmt-rece.service';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { HttpClient } from '@angular/common/http';
import { map } from 'lodash';


@Injectable()
export class DlvryOutMapDResolveService {
  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // COM_0027 성별코드 POT_0065 회원등급 COM_0016   , POT_0067 농기계 보험 코드
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('COM_0027,COM_0016,POT_0065,POT_0067,POT_0072, COM_0105, POT_0070')
    ]);
  }
}

 declare global {
   interface Window {
     kakao: any;
   }
   const kakao: any;
 }

 declare namespace Kakao {
  function init(appKey: string): void;
  
  namespace Navi {
    function start(params: {
      name: string;
      x: number;
      y: number;
      coordType: string;
    }): void;
  }
}



@Component({
  selector: 'dlvry-out-map-d',
  templateUrl: './dlvry-out-map-d.component.html',
  styleUrls: ['./dlvry-out-map-d.component.css']

})

export class DlvryOutMapDComponent implements OnInit {

  KaKaoJavascriptAPIKey = '578c38789242ad91376da827200cdd24';
  id: string;
  public signaturePad;
  position;
  mapConfig = { width: '100%', height: '50%' };
  flagg = true;
  public title = '';
  public loginVo: LoginVo = new LoginVo();
  public searchVo: PotRtmtMkrVo = new PotRtmtMkrVo();
  public detlVo: PotRtmtReceVo = new PotRtmtReceVo();
  public loginUserInfoVo: LoginUserInfoVo = new LoginUserInfoVo();
  public detlVo1: PotRtmtReceVo = new PotRtmtReceVo();
  public conVo: PotRtmtReceVo = new PotRtmtReceVo();
  public imglVo: PotRtmtReceVo = new PotRtmtReceVo();
  public twoScmiList: Array<PotRtmtReceVo>;
  public static map: any;
  public static marker: any;
  public static infowindow: any;
  public static iwContent: any;
  public detlForm: FormGroup;
  private formUtil: FormUtil;
  public chkLogin = false;
  public hisList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);
  public pageHeader: PageHeaderVo = new PageHeaderVo();
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadArpComponent;
  @ViewChild('paging') private paging: CmmPagingComponent;
  @ViewChild("canvas", { static: true }) canvas: ElementRef;
  @ViewChild('map') mapEl: ElementRef;
  sig: SignaturePad;

  public isApp = false;
  public isPos = false;
  public detlEdit = false; // 상세영역 수정상태
  public isImPos = false;
  public userIdReadOnly = true; // User Id 읽기모드 여부
  public isRegist = false; // 등록준비상태
  public playAlert: any;
  public coordinate = 0;
  public Addr = '';

  public loginForm: FormGroup;
  public mngrLoginForm: FormGroup;
  public mngrLgnVo: LoginVo = new LoginVo();
  public scmiForm: FormGroup;

  public twoScmiVo: PotRtmtReceVo = new PotRtmtReceVo();
  public twoScmiForm: FormGroup;
  
  scrnId: string;
  public dataItem: any;
  public imgSrc: any;
  constructor(
    public cmmLoginService: CmmLoginService,
    private toastr: ToastrService,
    private potSymtMemberService: PotMbmtMemberService,
    private potRtmtTrngService: PotRtmtTrngService,
    private localeService: CmmLocaleService,
    private potRtmtReceService: PotRtmtReceService,
    private cmmFileService: CmmFileService,
    private cmmCodeService: CmmCodeService,
    private modalService: BsModalService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    public bsModalRef: BsModalRef,
    public http: HttpClient,
  ){
    this.formUtil = new FormUtil(toastr, localeService, modalService);
    this.cmmLoginService.checkLogin().subscribe(res => {
      console.log("checkLogin");
      if (ObjectUtil.hasNoValue(res) || ObjectUtil.hasNoValue(res.loginVo)) {
        this.loginVo = new LoginVo();
      } else {
        this.loginVo = res.loginVo;
        this.loginUserInfoVo = res.loginUserInfoVo;
      }

      if (StringUtil.isNotBlank(this.loginVo.id)) {
        this.chkLogin = true;
      } else {
        this.chkLogin = false;
      }
      this.cmmLoginService.isLogin = this.chkLogin;
      this.cmmLoginService.loginVo = this.loginVo;
      this.cmmLoginService.loginUserInfoVo = this.loginUserInfoVo;

    });
  }

  ngOnInit(): void {
    this.title = '운송지역 위치 조회';
    this.pageHeader.scrnId = this.scrnId;
  this.route.params.subscribe(params => {
    this.id = params['id'];
  });
}

reloadMap() {
  kakao.maps.load(function () {
    // v3가 모두 로드된 후, 이 콜백 함수가 실행됩니다.

  });
}

ngAfterViewInit(): void {
   setTimeout(() => {
    this.selectDetail();
  });
}

ngOnDestroy() {
  try {
    clearInterval(this.playAlert);
  } catch (error) {
    
  }
  if (this.bsModalRef.content) {
    this.bsModalRef.content.closePopup = this.scrnId;
  }
}

private renderMap(
  mapContainer: HTMLElement,
  coordinate: [number, number],
  level: number
) {
  //   setInterval(function () {
  //     this.reMarker;
  // }, 10000);
  mapContainer = document.getElementById('map');
  const options = {
    // mapContainer: HTMLElement,
    center: new kakao.maps.LatLng(coordinate[0], coordinate[1]), //(O)
    level: level
  }

  //초기화 
   DlvryOutMapDComponent.map = new kakao.maps.Map(mapContainer, options);

   console.log('Map:', DlvryOutMapDComponent.map);

   const geocoder = new kakao.maps.services.Geocoder();

   console.dir("geocoder = " + geocoder);

   console.log("Addr = "+ this.Addr);

   geocoder.addressSearch(this.Addr , function(result, status) {

    // 정상적으로 검색이 완료됐으면 
     if (status === kakao.maps.services.Status.OK) {

        const coords = new kakao.maps.LatLng(result[0].y, result[0].x);
        console.log("result[0].y = " + result[0].y);
        console.log("result[0].x = " + result[0].x);

        // 결과값으로 받은 위치를 마커로 표시합니다
        const marker = new kakao.maps.Marker({
            map: DlvryOutMapDComponent.map,
            position: coords
        });
        console.log("marker = " + marker);


        //인포윈도우로 장소에 대한 설명을 표시한다.
        const infowindow = new kakao.maps.InfoWindow({
          content: '<div style="width:150px;text-align:center;padding:6px 0;">배달장소</div>'
      });
      infowindow.open(DlvryOutMapDComponent.map, marker);

      // 지도의 중심을 결과값으로 받은 위치로 이동시킵니다
      DlvryOutMapDComponent.map.setCenter(coords);
  } else {
    console.log("해당하는 주소를 찾을 수 없습니다.");
  }

   
    // setTimeout(() => {

    //   DlvryOutMapDComponent.map.relayout();
    


    // geocoder.addressSearch(this.Addr , function(result, status){

    //   console.log(this.Addr);

    //   if (status === kakao.maps.services.Status.OK) {
    //     this.position = new kakao.maps.LatLng(result[0].y, result[0].x);
    //     console.log("여기오나");
    //     // 결과값으로 받은 위치를 마커로 표시
    //     DlvryOutMapDComponent.marker = new kakao.maps.Marker({
    //       map: DlvryOutMapDComponent.map,
    //       position: this.position,
    //       clickable: true
    //     });
      

    // DlvryOutMapDComponent.map.setCenter(this.position);
    //   console.log('Map center set to:', this.position);

    // } else {

    //   console.error('주소를 찾을 수 없습니다.');
    // }
  });
  //});   
}

public navimap (
  // name: string,
  // x: number,
  // y: number,
  // coordType: 'wgs84' | 'katec'
) {
  
  // event.preventDefault();
  console.log("여기오나");

  // if (typeof Kakao != "undefined") {
  //   Kakao.init(this.KaKaoJavascriptAPIKey);
  //   console.log("Kakao 초기화 완료");

  // if (Kakao.Navi) {
  //   console.log("내비게이션 실행 시작");
  //   console.log("window.kakao.Navi = " + Kakao.Navi);

  //   Kakao.Navi.start({
  //     name: '현대백화점 판교점',
  //     x: 127.11205203011632,
  //     y: 37.39279717586919,
  //     coordType: 'wgs84',
  //   });
  //   console.log("내비게이션 실행 끝");
  // } else {
  //   console.log("카카오 내비가 올바르지 않습니다.");
  // }

  const address = this.Addr;
  console.log("Addr = " + this.Addr);
  const geocoder = new kakao.maps.services.Geocoder();
  if (typeof Kakao != "undefined") {
       Kakao.init(this.KaKaoJavascriptAPIKey);
       console.log("Kakao 초기화 완료");
  
  geocoder.addressSearch(address , function(result, status) {
    // 정상적으로 검색이 완료됐으면 
     if (status === kakao.maps.services.Status.OK) {
        const coords = new kakao.maps.LatLng(result[0].y, result[0].x);

        console.log("내비게이션 실행 시작");

        const options = {
          name: address,
          x: coords.getLng(),
          y: coords.getLat(),
          coordType: 'wgs84',          
        };
        console.log("coords.getLng() = " + result[0].y);
        console.log("coords.getLat() = " + result[0].x);
        console.log("navigation = " + options);
        
        if(Kakao.Navi) {
        Kakao.Navi.start(options);
        console.log("내비게이션 실행 끝");
        } else {
          console.log("Kakao.Navi 객체가 정의되지 않았습니다.");
        }
        // window.location.href = url;
     } else {
      console.error('주소 검색에 실패했습니다.');
     }
      
    });
  } 
}
  
  


  







private selectDetail(): void {

  this.detlVo.rcptSeq = this.dataItem.rcptSeq;
  this.potRtmtReceService.selectRcecDlvryOutDetailArp(this.detlVo).subscribe(res => {
    if (ObjectUtil.isNotEmpty(res.resultVo)) {
      if (ObjectUtil.isNotEmpty(res.resultVo.roadNoAddr)) {
        this.Addr = res.resultVo.roadNoAddr;
      }

        this.renderMap(
          this.mapEl.nativeElement,
          [37.50802, 127.062835], // 임의의 초기 좌표를 사용할 수도 있습니다
          3
        );
      //res.resultVo.longgrpTel = PipeUtil.phone(res.resultVo.longgrpTel, 'normal');
      //res.resultVo.longgrpBizNo = PipeUtil.BusinessNumber(res.resultVo.longgrpBizNo);
      this.detlVo = res.resultVo;
    } else {
      console.error('ResultVo is empty');
    }
  });
  if (StringUtil.isEmpty(this.dataItem.roadNoAddr)) {
    this.bsModalRef.hide();
  } 
}

public click_Close(event: any) {
  this.bsModalRef.hide();
}

humanReadable(seconds) {
  // if (seconds < 61) {
  //   return '00:' + addZero(seconds)
  // }
  // sec
  var hours = Math.floor(seconds / 3600)
  var mins = Math.floor((seconds - hours * 3600) / 60)
  var secs = seconds - hours * 3600 - mins * 60
  return addZero(hours) + '시간 ' + addZero(mins) + '분 ' + addZero(secs) + ' 초';

  function addZero(num) {
    return ((num < 10) ? '0' : '') + num
  }
}

}
