import { Component, OnInit, ViewChild, ElementRef, OnDestroy, AfterViewInit, Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { BsModalService } from 'ngx-bootstrap/modal';
import * as wjcCore from '@grapecity/wijmo';
import * as wjcGrid from '@grapecity/wijmo.grid';
import { WjFlexGrid } from '@grapecity/wijmo.angular2.grid';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CmmCheckboxComponent, CmmCheckynComponent, CmmCodeService, CmmDetailCodeVo, CmmFileBaseComponent, CmmFileMultiUploadComponent, CmmFileService, CmmTextinputComponent, CmmWjFlexGridComponent, DateUtil, FileVo, ItemInf, LocaleConstants, ObjectUtil, PipeUtil, StringUtil } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { PaginationInfoVo } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { CmmPagingComponent } from 'cmm-lib';
import { ColumnProvider } from 'cmm-lib';
import { ComPtmtPartsMasterService } from 'projects/com-lib/src/lib/services/com-ptmt-parts-master.service';
import { PotRtmtWorkVo } from '../model/pot-rtmt-work-vo';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { HTMLIds } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-Globals';
import { SigCapture } from 'projects/amr-client/src/app/sigcaptx/capture';
import { SessionControl } from 'projects/amr-client/src/app/sigcaptx/SigCaptX-SessionControl';
import { CheckVo } from 'projects/sample/model/check-vo';
import { VerifySig } from 'projects/amr-client/src/app/sigcaptx/verify';
import { PotRtmtWorkService } from '../service/pot-work-rece.service';
import { PotPtmtMchnService } from '../../../ptmt/mchn/service/pot-ptmt-mchn.service';
import { PotPtmtMchnVo } from '../../../ptmt/mchn/model/pot-ptmt-mchn-vo';

@Injectable()
export class RtmtWorkMapPopupResolveService {

  constructor(
    private comCodeService?: CmmCodeService
  ) { }
  // RTM_0001 교육상태
  resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    return Promise.all([
      this.comCodeService.setComCodeList('POT_0078, POT_0070, COM_0107, POT_0065')
    ]);
  }
}

// declare var kakao: any;
@Component({
  selector: 'rtmt-rece-map-popup',
  templateUrl: './rtmt-rece-map-popup.component.html',
  styleUrls: ['./rtmt-rece-map-popup.component.css']
})
export class RtmtWorkMapPopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = '';
  public scrnId = '';
  private formUtil: FormUtil;
  position;
  mapConfig = { width: '100%', height: '50%' };
  flagg = true;
  KaKaoJavascriptAPIKey = '578c38789242ad91376da827200cdd24';
  /** inputParameter */
  public inputParam: any;
  public uprComnCd: any;
  public uprCdVdval: any;
  public playAlert: any;
  
  public dataItem: any;
  public checkyn2: any;
  
  /** outputParameter */
  public outputParam: any;

  /** Grid List */
  public codeDetlList: wjcCore.CollectionView<any> = new wjcCore.CollectionView<any>([]);

  /** VO, FROM */
  public searchForm!: FormGroup;
  public checkForm!: FormGroup;
  public searchVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public detlVo: PotRtmtWorkVo = new PotRtmtWorkVo();

  public imglVo: PotPtmtMchnVo = new PotPtmtMchnVo();
  public conVo: PotRtmtWorkVo = new PotRtmtWorkVo();
  public checkVo: CheckVo = new CheckVo();
  public static map: any;
  public static marker: any;
  public static infowindow: any;
  public static iwContent: any;
  public isFirstChk = false;
  public siSgin = false;
  public payAmtBefore = 0;

  public itemSource: Array<ItemInf> = [];
  public fileObj: any;
  public imgLoaded = false;
  public isLong = true;
  public imgArr: Array<any> = [];
  public imgSrc: any;
  public imgUrl = '';

  
  @ViewChild('flexGrid') private flexGrid!: CmmWjFlexGridComponent;
  @ViewChild('paging') private paging!: CmmPagingComponent;
  @ViewChild('textinputUserNm') public textinputUserNm?: CmmTextinputComponent;
  @ViewChild('fileUploader') uploader: CmmFileMultiUploadComponent;
  @ViewChild('checkyn') public checkyn?: CmmCheckynComponent;
  @ViewChild('map') mapEl: ElementRef;

  constructor(
    public toastr: ToastrService,
    public localeService: CmmLocaleService,
    public modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private cmmFileService: CmmFileService,
    public potRtmtReceService: PotRtmtWorkService,
    private potPtmtMchnService: PotPtmtMchnService,
    public bsModalRef: BsModalRef,
    public elRef: ElementRef,
    public http: HttpClient,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  ngOnInit() {
    this.title = '농기계 위치 조회';
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.checkForm = this.formUtil.getFormGroup(this.checkVo, this.checkVo.inputValid);
    if(this.dataItem.payAmt == ""){
      this.dataItem.payAmt = 0;
    }
    this.detlVo = this.dataItem;
    console.log(this.detlVo);
    this.detlVo.basicRentlAmtDis = this.detlVo.basicRentlAmt / this.detlVo.rentlPerd;
    this.payAmtBefore = this.detlVo.payAmt;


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
    const options = {
      mapContainer: HTMLElement,
      center: new kakao.maps.LatLng(coordinate[0], coordinate[1]), //(O)
      level: level
    }
    RtmtWorkMapPopupComponent.map = new kakao.maps.Map(mapContainer, options);

    setTimeout(() => {
      RtmtWorkMapPopupComponent.map.relayout();


      // 마커를 표시할 위치입니다



      // https://ycg.kr/nongcall/nongcall/api/detectionNB6T/monitoringDetail/pid
      // this.http.post('https://api.nongcall.com/nc/api/detectionNB6T/monitoringDetail/pid', { "device_pid": this.dataItem.nongcallId })
      this.http.post('https://ycg.kr/nongcall/nongcall/api/detectionNB6T/monitoringDetail/pid', { "device_pid": this.dataItem.nongcallId })
        /*요청결과를 프로퍼퍼티에 할당한다.
        get메소드는 Observable<Object>를 반환한다.
        이때 타입이 일치하지 않기 때문에 컴파일 에러가 발생할 수 있다.
        아래 코드는 any[]라는 타입을 부여하여 있어서 발생하지 않는다.
        */
        
        .subscribe((res: any[]) => {
          console.log(res);

          if (res['code'] == '2000') {
            const position = new kakao.maps.LatLng(res['result'].latitude, res['result'].longitude);

            // 마커를 생성합니다
            RtmtWorkMapPopupComponent.marker = new kakao.maps.Marker({
              position: position,
              clickable: true // 마커를 클릭했을 때 지도의 클릭 이벤트가 발생하지 않도록 설정합니다
            });

            // 아래 코드는 위의 마커를 생성하는 코드에서 clickable: true 와 같이
            // 마커를 클릭했을 때 지도의 클릭 이벤트가 발생하지 않도록 설정합니다
            // marker.setClickable(true);

            // 마커를 지도에 표시합니다.
            RtmtWorkMapPopupComponent.marker.setMap(RtmtWorkMapPopupComponent.map);
            RtmtWorkMapPopupComponent.map.setCenter(new kakao.maps.LatLng(res['result'].latitude + 0.002, res['result'].longitude));

            let mobility_name = res['result'].mobility_name;
            let mobility_type = res['result'].mobility_type;
            let device_pid = res['result'].device_pid;
            let trip_distance = res['result'].trip_distance;
            let status = res['result'].status;
            let event_steal = res['result'].event_steal;
            let event_accident = res['result'].event_accident;
            let event_battery = res['result'].event_battery;
            let event_danger = res['result'].event_danger;
            let event_userarea = res['result'].event_userarea;
            let event_emergency = res['result'].event_emergency;
            let board_input_volt = res['result'].board_input_volt;
            let tilt_x = res['result'].tilt_x;
            let tilt_y = res['result'].tilt_y;
            let tilt_z = res['result'].tilt_z;

            let max_registered_at = res['result'].max_registered_at;
            let min_registered_at = res['result'].min_registered_at;

            let time = '0 초';
            if (StringUtil.isNotEmpty(max_registered_at) && StringUtil.isNotEmpty(min_registered_at)) {
              console.log(DateUtil.diffSeconds(min_registered_at, max_registered_at));
              time = this.humanReadable(DateUtil.diffSeconds(min_registered_at, max_registered_at));
            }

            let accCount = 0;
            let stateRed = 'css-18mhfiu';
            let stateYellow = 'css-18mhfiu';
            let stateGreen = 'css-18mhfiu';
            // 18mhfiu - selected
            // 131mjw5 - default
            let statusClass = ''
            if (status == '운행중') {
              statusClass = 'css-15xewy9-green';
            } else {
              statusClass = 'css-15xewy9';
              // accCount++;
            }

            if (event_danger == '정상') {
              event_danger = 'css-1ncjykq';
            } else {
              event_danger = 'css-1ncjykq-danger';
              accCount++;
            }

            if (event_userarea == '정상') {
              event_userarea = 'css-1ncjykq';
            } else {
              event_userarea = 'css-1ncjykq-danger';
              accCount++;
            }

            if (event_emergency == '정상') {
              event_emergency = 'css-1ncjykq';
            } else {
              event_emergency = 'css-1ncjykq-danger';
              accCount++;
            }

            if (event_battery = '정상') {
              event_battery = 'css-1ncjykq';
            } else {
              event_battery = 'css-1ncjykq-danger';
              accCount++;
            }

            if (accCount > 0) {
              stateYellow = 'css-18mhfiu-yellow';
            }


            if (event_accident == '정상') {
              event_accident = 'css-1ncjykq';
            } else {
              event_accident = 'css-1ncjykq-danger';
              stateRed = 'css-18mhfiu-red';
            }


            if (stateYellow == 'css-18mhfiu' && stateRed == 'css-18mhfiu') {
              stateGreen = 'css-18mhfiu-green';
            }

            RtmtWorkMapPopupComponent.iwContent =
              '<div class="css-kufly7"><div class="css-l7pzdy">' +
              '<p aria-label="" class=" css-1wqni8z" data-mui-internal-clone-element="true">' + mobility_name + '</p>' +
              '<strong class="css-jpgmo2">[기기종류: ' + mobility_type + ']</strong>' +
              '<div style="display: flex; justify-content: center; align-items: center;">' +
              '<div class="' + statusClass + '"></div>' +
              '<span style="font-weight: 400; font-size: 14px; line-height: 16px; color: rgb(72, 72, 72);">' + status + '</span>' +
              '</div>' +
              '</div>' +
              '<div class="css-1kd7hn5">' +
              '<img src="' + this.imgSrc +'" class="css-8u6g2q" onerror="this.src=\'/amr/angular/assets/img/no-image.gif\'" style="height: max-content;" >' +
              '<div class="css-1j3scej">' +
              '<div class="css-zro5bt">' +
              '<span class="css-rn20ln">운행기록</span>' +
              '<div class="css-1xke549">' + time + ' 운행</div>' +
              '</div>' +
              '<div class="css-zro5bt">' +
              '<span class="css-rn20ln">이동거리</span>' +
              '<div class="css-1xke549">' + trip_distance + ' km</div>' +
              '</div>' +
              '<div class="css-zro5bt">' +
              '<span class="css-rn20ln">농기계 전압</span>' +
              '<div class="css-1xke549">' + board_input_volt + 'V</div>' +
              '</div>' +
              '<div class="css-zro5bt">' +
              '<span class="css-rn20ln">각도(X/Y/Z)</span>' +
              '<div class="css-1xke549">' + tilt_x + ' / ' + tilt_y + ' / ' + tilt_z + '</div>' +
              '</div>' +
              '<div class="css-lqqhsz">' +
              '<span class="css-rn20ln">현재상태</span>' +
              '<div class="css-1owms6q">' +
              '<div class="' + stateGreen + '">정상</div>' +
              '<div class="' + stateYellow + '">주의</div>' +
              '<div class="' + stateRed + '">위험</div>' +
              '</div>' +
              '</div>' +
              '<div class="css-lqqhsz">' +
              '<span class="css-rn20ln">발생사고</span>' +
              '<div class="css-1owms6q">' +
              '<div class="' + event_accident + '">차량전복</div>' +
              '<div class="' + event_danger + '">위험운전</div>' +
              '<div class="' + event_userarea + '">사용지역이탈</div> ' +
              '<div class="' + event_emergency + '">위험지역진입</div>' +
              '<div class="' + event_battery + '">배터리부족</div>' +
              '</div>' +
              '</div>' +
              '</div>' +
              '</div>' +
              '<div class="css-1yh2kpt"></div>' +
              '</div>';

            // 인포윈도우를 생성합니다
            RtmtWorkMapPopupComponent.infowindow = new kakao.maps.InfoWindow({
              content: RtmtWorkMapPopupComponent.iwContent,
              removable: true
            });
            RtmtWorkMapPopupComponent.infowindow.open(RtmtWorkMapPopupComponent.map, RtmtWorkMapPopupComponent.marker);

            // 마커에 클릭이벤트를 등록합니다
            kakao.maps.event.addListener(RtmtWorkMapPopupComponent.marker, 'click', function () {
              // 마커 위에 인포윈도우를 표시합니다
              RtmtWorkMapPopupComponent.infowindow.open(RtmtWorkMapPopupComponent.map, RtmtWorkMapPopupComponent.marker);
            });
            // TODO: 일정주기로 호출 안됨
            // setTimeout(this.reMarker, 1000);
            
          } else {
            this.formUtil.modalMessage('warning', res['message'], 'T_WARN');
            this.bsModalRef.hide();
          }
        }, (err: any[]) => {
          // console.log(err['error'].message);
          this.formUtil.modalMessage('warning', this.dataItem.nongcallId + ': ' + err['error'].message, 'T_WARN');
          this.bsModalRef.hide();
        });
    });
  }

  public reMarker() {
    this.http.post('https://api.nongcall.com/nc/api/detectionNB6T/monitoringDetail/pid', { "device_pid": this.dataItem.nongcallId })
      /*요청결과를 프로퍼퍼티에 할당한다.
      get메소드는 Observable<Object>를 반환한다.
      이때 타입이 일치하지 않기 때문에 컴파일 에러가 발생할 수 있다.
      아래 코드는 any[]라는 타입을 부여하여 있어서 발생하지 않는다.
      */

      .subscribe((res: any[]) => {
        console.log(res);

        if (res['code'] == '2000') {
          const position = new kakao.maps.LatLng(res['result'].latitude, res['result'].longitude);

          RtmtWorkMapPopupComponent.marker.setosition(position);

          // 아래 코드는 위의 마커를 생성하는 코드에서 clickable: true 와 같이
          // 마커를 클릭했을 때 지도의 클릭 이벤트가 발생하지 않도록 설정합니다
          // marker.setClickable(true);

          let mobility_name = res['result'].mobility_name;
          let mobility_type = res['result'].mobility_type;
          let device_pid = res['result'].device_pid;
          let trip_distance = res['result'].trip_distance;
          let status = res['result'].status;
          let event_steal = res['result'].event_steal;
          let event_accident = res['result'].event_accident;
          let event_battery = res['result'].event_battery;
          let event_danger = res['result'].event_danger;
          let event_userarea = res['result'].event_userarea;
          let event_emergency = res['result'].event_emergency;
          let board_input_volt = res['result'].board_input_volt;
          let tilt_x = res['result'].tilt_x;
          let tilt_y = res['result'].tilt_y;
          let tilt_z = res['result'].tilt_z;

          let max_registered_at = res['result'].max_registered_at;
          let min_registered_at = res['result'].min_registered_at;

          let time = '0 초';
          if (StringUtil.isNotEmpty(max_registered_at) && StringUtil.isNotEmpty(min_registered_at)) {
            console.log(DateUtil.diffSeconds(min_registered_at, max_registered_at));
            time = this.humanReadable(DateUtil.diffSeconds(min_registered_at, max_registered_at));
          }

          let accCount = 0;
          let stateRed = 'css-18mhfiu';
          let stateYellow = 'css-18mhfiu';
          let stateGreen = 'css-18mhfiu';
          // 18mhfiu - selected
          // 131mjw5 - default
          let statusClass = ''
          if (status == '운행중') {
            statusClass = 'css-15xewy9-green';
          } else {
            statusClass = 'css-15xewy9';
            // accCount++;
          }

          if (event_danger == '정상') {
            event_danger = 'css-1ncjykq';
          } else {
            event_danger = 'css-1ncjykq-danger';
            accCount++;
          }

          if (event_userarea == '정상') {
            event_userarea = 'css-1ncjykq';
          } else {
            event_userarea = 'css-1ncjykq-danger';
            accCount++;
          }

          if (event_emergency == '정상') {
            event_emergency = 'css-1ncjykq';
          } else {
            event_emergency = 'css-1ncjykq-danger';
            accCount++;
          }

          if (event_battery = '정상') {
            event_battery = 'css-1ncjykq';
          } else {
            event_battery = 'css-1ncjykq-danger';
            accCount++;
          }

          if (accCount > 0) {
            stateYellow = 'css-18mhfiu-yellow';
          }


          if (event_accident == '정상') {
            event_accident = 'css-1ncjykq';
          } else {
            event_accident = 'css-1ncjykq-danger';
            stateRed = 'css-18mhfiu-red';
          }


          if (stateYellow == 'css-18mhfiu' && stateRed == 'css-18mhfiu') {
            stateGreen = 'css-18mhfiu-green';
          }

          const iwContent =
            '<div class="css-kufly7"><div class="css-l7pzdy">' +
            '<p aria-label="" class=" css-1wqni8z" data-mui-internal-clone-element="true">' + mobility_name + '</p>' +
            '<strong class="css-jpgmo2">[기기종류: ' + mobility_type + ']</strong>' +
            '<div style="display: flex; justify-content: center; align-items: center;">' +
            '<div class="' + statusClass + '"></div>' +
            '<span style="font-weight: 400; font-size: 14px; line-height: 16px; color: rgb(72, 72, 72);">' + status + '</span>' +
            '</div>' +
            '</div>' +
            '<div class="css-1kd7hn5">' +
            '<img src="' + this.imgSrc +'" class="css-8u6g2q" onerror="this.src=\'/amr/angular/assets/img/no-image.gif\'" style="height: max-content;" >' +
            '<div class="css-1j3scej">' +
            '<div class="css-zro5bt">' +
            '<span class="css-rn20ln">운행기록</span>' +
            '<div class="css-1xke549">' + time + ' 운행</div>' +
            '</div>' +
            '<div class="css-zro5bt">' +
            '<span class="css-rn20ln">이동거리</span>' +
            '<div class="css-1xke549">' + trip_distance + ' km</div>' +
            '</div>' +
            '<div class="css-zro5bt">' +
            '<span class="css-rn20ln">농기계 전압</span>' +
            '<div class="css-1xke549">' + board_input_volt + 'V</div>' +
            '</div>' +
            '<div class="css-zro5bt">' +
            '<span class="css-rn20ln">각도(X/Y/Z)</span>' +
            '<div class="css-1xke549">' + tilt_x + ' / ' + tilt_y + ' / ' + tilt_z + '</div>' +
            '</div>' +
            '<div class="css-lqqhsz">' +
            '<span class="css-rn20ln">현재상태</span>' +
            '<div class="css-1owms6q">' +
            '<div class="' + stateGreen + '">정상</div>' +
            '<div class="' + stateYellow + '">주의</div>' +
            '<div class="' + stateRed + '">위험</div>' +
            '</div>' +
            '</div>' +
            '<div class="css-lqqhsz">' +
            '<span class="css-rn20ln">발생사고</span>' +
            '<div class="css-1owms6q">' +
            '<div class="' + event_accident + '">차량전복</div>' +
            '<div class="' + event_danger + '">위험운전</div>' +
            '<div class="' + event_userarea + '">사용지역이탈</div> ' +
            '<div class="' + event_emergency + '">위험지역진입</div>' +
            '<div class="' + event_battery + '">배터리부족</div>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '<div class="css-1yh2kpt"></div>' +
            '</div>';
          // 인포윈도우를 생성합니다
          RtmtWorkMapPopupComponent.infowindow.setContent(iwContent);

        } else {
          this.formUtil.modalMessage('warning', res['message'], 'T_WARN');
          this.bsModalRef.hide();
        }
      }, (err: any[]) => {
        // console.log(err['error'].message);
        this.formUtil.modalMessage('warning', this.dataItem.nongcallId + ': ' + err['error'].message, 'T_WARN');
        this.bsModalRef.hide();
      });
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



  private selectDetail(): void {
    this.imglVo.mchnId = this.dataItem.mchnId;
    this.potPtmtMchnService.selectTrng(this.imglVo).subscribe(res => {
      if (ObjectUtil.isNotEmpty(res.resultVo)) {
        if (ObjectUtil.isNotEmpty(res.resultVo.disposalDt)) {
          res.resultVo.disposalDt = PipeUtil.timestamp(res.resultVo.disposalDt);
        }
        res.resultVo.longgrpTel = PipeUtil.phone(res.resultVo.longgrpTel, 'normal');
        res.resultVo.longgrpBizNo = PipeUtil.BusinessNumber(res.resultVo.longgrpBizNo);
        this.imglVo = res.resultVo;
        this.selectFileInfo(this.imglVo.picFilepath, this.uploader);
      } else {
      }
    });
  }

  private selectFileInfo(atchFileId: string, uploader: CmmFileBaseComponent): void {
    const fileList = [];
    if (atchFileId) {
      this.cmmFileService.selectFiles(atchFileId).subscribe(res => {
        const resItems = res.result;
        for (const item of resItems) {
          const fileVo = <FileVo>item;
          fileList.push(fileVo);
        }
        uploader.setDownloader(fileList);
        this.imageLoad();
      });
    } else {
      uploader.setDownloader(fileList);
    }
  }

  public imageLoad() {
    try {
      this.fileObj = this.uploader.downloader[0];
      console.log(this.fileObj);
      if (this.fileObj.atchFileId) { // 첨부파일 조회의 경우
        this.fileLoad(this.fileObj.atchFileId, this.fileObj.atchFileSrno);
      } else { // 임시파일 조회의 경우
        this.imgSrc = `/cmm/tempImgView.do?tempAtchFileId=${this.fileObj.tempAtchFileId}`;
        this.imgArr.push(LocaleConstants.contextRoot + this.imgSrc);
        // this.imgLoaded = true;
      }
    } catch (error) {

    }
  }

  public fileLoad(atchFileId: string, atchFileSrno: string) {
    this.cmmFileService.imgView(atchFileId, atchFileSrno).subscribe((resp: any) => {
      const file: File = resp;
      const mimeType = file.type;
      console.log('mimeType' + mimeType);
      if (mimeType.match(/image\/*/) == null) {
        console.log('Only images are supported.');
        return;
      }
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        this.imgSrc = reader.result;
        this.imgArr.push(this.imgSrc);
        // this.imgLoaded = true;
      }



      if (StringUtil.isEmpty(this.dataItem.nongcallId)) {
        this.formUtil.modalMessage('warning', '등록된 농콜단말이 없습니다.', 'T_WARN');
        this.bsModalRef.hide();
      } else {

        // this.playAlert = setInterval(this.reMarker, 10000,);
        this.renderMap(
          this.mapEl.nativeElement,
          [37.50802, 127.062835],
          3
        )
      }
    });


  }


  /**
   * grid Initialize : 그리드 초기화
   */
  public event_initGrid(flexGrid: WjFlexGrid) {
    const gridLayout = [
      { header: 'L_PART_ID', binding: 'partsId', width: 100, align: 'center' },
      { header: 'L_PART_NAME', binding: 'partsNm', width: '2*', align: 'center' },
      { header: 'L_PART_SPEC', binding: 'partsSpec', width: '*', align: 'center' },
      { header: 'L_PART_MODEL_NM', binding: 'mchnGrpAlias', width: '*', align: 'center' },
      { header: 'L_PART_INVENT_QUA', binding: 'inventory', width: '*', align: 'center' },
      { header: 'L_PART_INVENT_UNIT_QUA', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
      { header: 'L_PART_INVENT_AMOUNT', binding: 'purchsUnitAmtLast', width: '*', align: 'center' },
    ];
    const grid = new ColumnProvider(flexGrid, gridLayout);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public click_Search() {
    this.comPopupService_selectCodeDetlPopList(0);
  }

  /**
   * Search Form Send : 목록 조회
   */
  public comPopupService_selectCodeDetlPopList(pageIndex: number) {
    // this.searchVo.comnCd = this.inputParam;
    // this.searchVo.pageIndex = pageIndex;
    // this.searchVo.uprComnCd = this.uprComnCd;
    // this.searchVo.uprCdVdval = this.uprCdVdval;

    // this.comPopupService.selectPartMasterList(this.searchVo).subscribe(res => {
    //   if (ArrayUtil.isNotEmpty(res.resultList)) {
    //     this.codeDetlList = new wjcCore.CollectionView(res.resultList); // 조회결과 Grid세팅
    //     // this.paging.pagingInfo = res.paginationInfo; // 페이징정보 세팅
    //     this.paging.pagingInfo.totalRecordCount = res.resultList.length;
    //     this.bsModalRef.content.outputParam = res.resultList[0];

    //     // 타이틀은 한번만 지정 한다.
    //     if (this.isFirstChk === false) {
    //       this.title = res.resultList[0].comnCdNm;
    //       this.isFirstChk = true;
    //     }
    //   } else {
    //     this.formUtil.toastrMessage('info', 'msg.00001', 'T_INFO');
    //     this.codeDetlList = new wjcCore.CollectionView();
    //     this.paging.init();
    //   }
    // });
  }

  /**
   * PagingInfo Change Event
   */
  public event_changedPagingInfo(pagingInfo: PaginationInfoVo) {
    this.formUtil.pagingToVo(this.searchVo, pagingInfo);
    if (pagingInfo.totalRecordCount > 0) {
      this.comPopupService_selectCodeDetlPopList(this.searchVo.pageIndex);
    }
  }

  /**
   * Grid Select Event
   */
  public event_selectGrid(value: any) {
    this.outputParam = this.codeDetlList.currentItem; // 그리드 선택시 입력폼 세팅
  }

  /**
   * Grid Select Event
   */
  public click_selectGrid(event) {
    const ht: wjcGrid.HitTestInfo = this.flexGrid.hitTest(event);
    //console.log('ht='+ht);
    console.log('wjcGrid.CellType[ht.cellType]=' + wjcGrid.CellType[ht.cellType]);
    if (wjcGrid.CellType.Cell === ht.cellType) {
      this.outputParam = this.codeDetlList.currentItem as PotRtmtWorkVo;
      this.click_Confirm(event);
    }
  }

  /**
   * 모달창을 닫는다.
   */
  public click_Close(event: any) {
    this.bsModalRef.hide();
  }

  /**
   * Parent Component로 보낼 값을 세팅한 후 모달창을 닫는다.
   */
  public click_Confirm(event: any) {
    RtmtWorkMapPopupComponent.infowindow.setContent("123");
  }

  public resizeMap() {
    var mapContainer = document.getElementById('map');
    mapContainer.style.width = '650px';
    mapContainer.style.height = '650px';
  }

}
