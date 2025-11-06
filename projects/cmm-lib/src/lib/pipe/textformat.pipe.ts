import { Pipe, PipeTransform } from '@angular/core';
import { conformToMask } from 'text-mask-core';
import { CmmSrnoGsnVo } from '../model/cmm-srno-gsn-vo';
import { LocalStorageUtil } from '../utils/LocalStorageUtil';
import { GlobalsConstants } from '../utils/GlobalsConstants';
import { ObjectUtil } from '../utils/ObjectUtil';

@Pipe({
  name: 'textformat'
})
export class TextformatPipe implements PipeTransform {

  private options: Object = {};
  private srnoGsnList: Array<CmmSrnoGsnVo> = new Array<CmmSrnoGsnVo>();

  constructor( ) { 
    this.srnoGsnList = LocalStorageUtil.loadLocal('srnoGsnList');
  }

  transform(value: any, pattern:string, args?: any): any {
    if (ObjectUtil.isBlank(value)) {
      return '';
    }
    if(pattern === 'cagMgmtNo' && value.length >= 20){ // 20자리 이상인 경우
      pattern = 'cagMgmtNo22';
    }
    if(pattern === 'hsCd'){ // hsCd인 경우
      if(value.length <= 6){ // 6자리 이하인 경우
        return value;
      }else if(value.length >= 9){ // 9자리 이상인 경우
        pattern = 'hsCd12';
      }else{
        pattern = 'hsCd8';
      }
    }
    if(!pattern || this.getPattern(pattern, value).length === 0){ // 패턴이 없는 경우
      return value;
    }
    const rtnValue = conformToMask(value, this.getPattern(pattern, value), {guide: false});
    if(rtnValue.meta.someCharsRejected){ // Format이 잘못된 경우
      return value;
    }
    return rtnValue.conformedValue;
  }

  private pushPattern(array: Array<any>){
    const rtnObj: RegExp[] = [];
    array.forEach((items:  Array<any>) => {
      items.forEach((item: any) => {
        rtnObj.push(item);
      });
    });
    return rtnObj;
  }

  private getPattern(pattern: string, value?: string) {
    // [1-9] : 1이상의 숫자로 시작
    // \d : 0을 포함한 숫자
    // [A-Z] : 영문 대문자
    // 문서구별코드 : 3자리 모두 영수 가능
    const docTp = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/];
    // 섹터코드 : 5자리 모두 영수 가능
    // const sectCd = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/];
    const sectCd = GlobalsConstants.sctrTextFormat;
    // 조직코드 : 5자리 모두 영수 가능
    // const organCd = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/];
    const organCd = GlobalsConstants.orgnCdTextFormat;
    // 세관코드 : 5자리 모두 영수 가능
    // const custCd = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/];
    const custCd = GlobalsConstants.orgnCdTextFormat;
    // 기관코드 : 5자리 모두 영수 가능
    const ittCd = GlobalsConstants.orgnCdTextFormat;
    // 세관 or 기관코드 : 5자리 모두 영수 가능
    const custIttCd = GlobalsConstants.orgnCdTextFormat;
    // 업체코드(신고인부호) : 문자1자리 + 숫자4자리
    // ※ FD로 시작하는 업체코드의 경우 하위 3자리는 영숫자 가능
    let coCd = [/[A-Z]/, /\d/, /\d/, /\d/, /\d/];
    // if(value.startsWith('FD')){
    if( value?.startsWith('FD')){
      coCd = [/[A-Z]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/];
    }
    // 국가코드 : 문자2자리
    const cntyCd = [/[A-Z]/, /[A-Z]/];
    // 지역코드 : 5자리 모두 문자
    const regnCd = [/[A-Z]/, /[A-Z]/, /[A-Z]/, /[A-Z]/, /[A-Z]/];
    // 채널 : I, E, G, U
    const chnl = [/[IEGU]/];
    // 구분 : 영문 대문자
    const div = [/[A-Z]/];
    // 년도
    const year = [/\d/, /\d/, /\d/, /\d/];
    // 일련번호2
    const serial2 = [/\d/, /\d/];
    // 일련번호3
    const serial3 = [/\d/, /\d/, /\d/];
    // 일련번호4
    const serial4 = [/\d/, /\d/, /\d/, /\d/];
    // 일련번호6
    const serial6 = [/\d/, /\d/, /\d/, /\d/, /\d/, /\d/];
    // 일련번호9
    const serial9 = [/\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/];
    // 일련번호12
    const serial12 = [/\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/, /\d/];
    // MRN : 업체코드(AN5)+년도(N4)+일련번호(N6)
    const mrn: RegExp[] = this.pushPattern([ coCd, year, serial6 ]);
    // MSN : 숫자4자리
    const msn = [/\d/, /\d/, /\d/, /\d/];
    // HSN : 숫자3자리
    const hsn = [/\d/, /\d/, /\d/];
    // 운항등록번호 : 업체코드(AN5)+년도(N4)+일련번호(N6)
    const slngRgsrNo = this.pushPattern([ coCd, year, serial6 ]);

    let rtnObj: any[] = [];
    switch(pattern){
      case 'tinNo' : // M(법인), P(자연인) + 일련번호(N12) + 체크(A1)
        // rtnObj = this.pushPattern([ [/[MP]/], serial12, [/[A-Z]/] ]);
        break;
      case 'bizNumber' : // 변경예정
        rtnObj = [/[1-9]/, /\d/, /\d/, '-', /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/, /\d/]; // 000-00-00000
        break;
      case 'phoneNumber' : // 변경예정
        rtnObj = ['(', /\d/, /\d/, /\d/, ')', /\d/, /\d/, /\d/, '-', /\d/, /\d/, /\d/, /\d/]; // (000)000-0000
        break;
      /*case 'clr001' :
        // 참조번호 : 신고인부호(an5) + 년도(n4) + 문서구별코드(DAU) + 일련번호(n6) + 채널(A1) : H0001-2018-SAD-000001-P
        rtnObj = this.pushPattern([ coCd, ['-'], year, ['-'], docTp, ['-'], serial6, ['-'], div ]);
        break;
      case 'clr002' :
        // SAD번호 : 섹터코드(an5)+년도(n4)+문서구별코드(a3)+일련번호(n6) + 구분(A1) : SDLT1-2018-IMA-000001-I
        rtnObj = this.pushPattern([ sectCd, ['-'], year, ['-'], docTp, ['-'], serial6, ['-'], div ]);
        break;
      */
      case 'hsCd8' :
        // hsCd 8자리 : [n6]+'.'+[n2] : 010121.00
        rtnObj = this.pushPattern([ serial6, ['.'], serial2 ]);
        break;
      case 'hsCd12' :
        // hsCd 12자리 : [n6]+'.'+[n2]+'.'+[n4] : 010121.00.0000
        rtnObj = this.pushPattern([ serial6, ['.'], serial2, ['.'], serial4 ]);
        break;
      /*case 'col001' :
        // 고지서번호 : 세관코드(a5)+년도(n4)+문서구별코드(an3)+일련번호(n6)+채널(a1) : CMDP2-2018-AMD-000001-I
        rtnObj = this.pushPattern([ custCd, ['-'], year, ['-'], docTp, ['-'], serial6, ['-'], div ]);
        break;
      */
      /*case 'cag001' :
        // 적하목록관리번호 : 업체코드(AN5)+년도(N4)+문서구별코드(CAG)+일련번호(N6) + 채널(A1) : A0001-2018-CAG-000001-C
        rtnObj = this.pushPattern([ coCd, ['-'], year, ['-'], [/[C]/, /[A]/, /[G]/], ['-'], serial6, ['-'], chnl ]);
        break;*/
      case 'cagMgmtNo' :
        // 화물관리번호 : MRN(an15) + MSN(an4) + HSN(an3) : A00012018000001-0001
        rtnObj = this.pushPattern([ mrn, ['-'], msn ]);
        break;
      case 'cagMgmtNo22' :
        // 화물관리번호 : MRN(an15) + MSN(an4) + HSN(an3) : A00012018000001-0001-001
        rtnObj = this.pushPattern([ mrn, ['-'], msn, ['-'], hsn ]);
        break;
      case 'cagMgmtNoOrg' :
        // 화물관리번호(재고용) : 조직코드(AN5)+년도(N4)+일련번호(N6) + '-' + MSN(an4)
        rtnObj = this.pushPattern([ organCd, year, serial6, ['-'], msn ]);
        break;
      case 'hblRgsrNo' :
        // HBL등록번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        rtnObj = this.pushPattern([ mrn, ['-'], serial4 ]);
        break;
      case 'dpgeRqstNo' :
        // 적출신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        rtnObj = this.pushPattern([ mrn, ['-'], serial4 ]);
        break;
      case 'dpgeRprtNo' :
        // 적출보고번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        rtnObj = this.pushPattern([ mrn, ['-'], serial4 ]);
        break;
      case 'mnfsMdfyRqstNo' :
        // 적하목록정정신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        rtnObj = this.pushPattern([ mrn, ['-'], [/[A-Z0-9]/], serial3 ]);
        break;
      case 'lstCsclRqstNo' :
        // 목록통관신청번호 : MRN(an15) + 일련번호(n2) : A00012018000001-01
        rtnObj = this.pushPattern([ mrn, ['-'], serial2 ]);
        break;
      case 'ldunRqstNo' :
        // 하역신청번호 : MRN(an15) + 일련번호(n2) : A00012018000001-01
        rtnObj = this.pushPattern([ mrn, ['-'], serial2 ]);
        break;
      case 'ldunRprtNo' :
        // 하역보고번호 : MRN(an15) + 일련번호(n2) : A00012018000001-01
        rtnObj = this.pushPattern([ mrn, ['-'], serial2 ]);
        break;
      case 'loadRqstNo' :
        // 적재신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        rtnObj = this.pushPattern([ mrn, ['-'], serial4 ]);
        break;
      case 'slngRgsrNo' :
        // 운항등록번호 : 업체코드(AN5)+년도(N4)+일련번호(N6) : A00012018000001
        rtnObj = slngRgsrNo;
        break;
      case 'loadModyRqstNo' :
        // 적재정정신청번호 : 운항등록번호(an15) + 일련번호(n4) : A00012018000001-0001
        rtnObj = this.pushPattern([ slngRgsrNo, ['-'], serial4 ]);
        break;
      case 'loadRprtNo' :
        // 적재보고번호 : 운항등록번호(an15) + 일련번호(n2) : A00012018000001-01
        rtnObj = this.pushPattern([ slngRgsrNo, ['-'], serial2 ]);
        break;
      case 'trnhRqstNo' :
        // 환적신청번호 : MRN(an15) + 일련번호(n4) : A00012018000001-0001
        rtnObj = this.pushPattern([ mrn, ['-'], serial4 ]);
        break;
      case 'etc001' :
        // 기타채번 : 조직코드(AN5)+년도(N4)+문서구별코드(A3)+일련번호(n6)+채널(a1)
        // 2개 이상의 채번형식을 갖는 문자열에 적용
        rtnObj = this.pushPattern([ organCd, ['-'], year, ['-'], [/[A-Z]/, /[A-Z]/, /[A-Z]/], ['-'], serial6, ['-'], chnl ]);
        break;
      case 'sctrCd' :
        rtnObj = this.pushPattern([ sectCd ]);
        break;
      case 'cstmCd' :
        rtnObj = this.pushPattern([ custCd ]);
        break;
      default : break;
    }
    
    if(rtnObj.length === 0){
      rtnObj = this.getSrnoGsn(pattern, value);
    }

    return rtnObj;
  }

  // PSC003(PNR일련번호생성신청): 잘못 기재된 예. 미사용
  // 등록: 항공편명(AN6) + 년도월일(N8))+일련번호(AN6)
  // 실제: 항공편명(AN5) + 년도월일(N8))+일련번호(N6)
  private getSrnoGsn(pattern: string, value?: string) {
    const srnoGsnVo = this.srnoGsnList.find(item => item.gsnCd === pattern.toUpperCase());
    if(!srnoGsnVo){
      return [];
    }
    // const regExp = /\((.*?)\)/g; // 괄호 포함 추출
    const regExp = /(?<=\()(.+?)(?=\))/g; // 괄호 없이 추출
    const srnoSytmCnArr: RegExpMatchArray|null = srnoGsnVo.srnoSytmCn.match(regExp);
    if(!srnoSytmCnArr){
      return [];
    }

    const patternArr: any[] = [];
    srnoSytmCnArr.forEach(item => {
      item = item.toUpperCase();
      const strTp = item.replace(/[0-9]/g, ''); // 숫자 삭제
      const lenTp = Number(item.replace(strTp, '')); // 문자부 삭제
      const itemPattern: RegExp[] = [];
      if(strTp === 'N'){
        for(let i=0; i<lenTp; i++){
          itemPattern.push(/\d/);  
        }
      }else if(strTp === 'A'){
        for(let i=0; i<lenTp; i++){
          itemPattern.push(/[A-Z]/);  
        }
      }else if(strTp === 'AN'){
        for(let i=0; i<lenTp; i++){
          itemPattern.push(/[A-Z0-9]/);  
        }
      }else{
        for(let i=0; i<item.length; i++){
          itemPattern.push(new RegExp(`[${item.charAt(i)}]`));
        }
      }
      patternArr.push(itemPattern);
      patternArr.push(['-']);
    });
    patternArr.pop();  // 마지막건 제거
    return this.pushPattern(patternArr);
  }

}
