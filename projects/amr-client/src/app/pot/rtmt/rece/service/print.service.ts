import { ElementRef, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PotRtmtReceVo } from '../model/pot-rtmt-rece-vo';
import { CmmCodeService, ArrayUtil, PipeUtil, CmmDetailCodeVo, FormUtil, CmmLocaleService, CmmBase } from 'cmm-lib';
import { PotRtmtReceService } from './pot-rtmt-rece.service';
import { PotMbmtMemberVo } from '../../mbmt/model/pot-mbmt-member-vo';
import { PotMbmtMemberService } from '../../mbmt/service/pot-mbmt-member.service';
import { CmmLoginService } from 'projects/amr-client/src/app/cmm/services/cmm-login.service';
import { ToastrService } from 'ngx-toastr';
import { BsModalService } from 'ngx-bootstrap/modal';
import { BatchOutputService } from '../../../com/service/batch-output.service';
import { LeaseAgreementService } from '../../../com/service/lease-agreement.service';
import { CheckListService } from '../../../com/service/check-list.service';
import { TaxFreeoilService } from '../../../com/service/tax-freeoil.service';
import { PersonalInfoService } from '../../../com/service/personal-info.service';
import { TransportAppService } from '../../../com/service/transport-app.service';
import { WorkagencyAppService } from '../../../com/service/workagency-app.service';
import { SafeTreatmentService } from '../../../com/service/safe-treatment.service';
@Injectable({
  providedIn: 'root'
})
export class PrintService {

  private formUtil: FormUtil;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private cmmCodeService: CmmCodeService,
    private potRtmtReceService: PotRtmtReceService,
    private batchOutputService: BatchOutputService,
    private leaseAgreementService: LeaseAgreementService,
    private checkListService: CheckListService,
    private taxFreeoilService: TaxFreeoilService,
    private personalInfoService: PersonalInfoService,
    private transportAppService: TransportAppService,
    private workagencyAppService: WorkagencyAppService,
    private safeTreatmentService: SafeTreatmentService,
    private potSymtMemberService: PotMbmtMemberService,
    private cmmLoginService: CmmLoginService,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  //일괄출력
  processAndPrintAll(selectedRowData: any): void {
    let conVo = new PotRtmtReceVo();
    conVo.ycgMbrNo = selectedRowData.ycgMbrNo;
    conVo.rentBgnYmd = selectedRowData.rentBgnYmd;
    conVo.rentEndYmd = selectedRowData.rentEndYmd;
    conVo.rentlOffCd = selectedRowData.rentlOffCd;
    conVo.rentlTpCd = selectedRowData.rentlTpCd;
    const reserveRentl = this.cmmCodeService.getParam('P_RESERVE_RENTL') === 'Y';
    let oilBat = this.cmmCodeService.getParam('P_PRINT_OIL_BAT') === 'Y';
    let oil_1 = ["OIL0001", "OIL0002"].includes(selectedRowData.dutyFreeFuel);

    // ✅ formUtil.confirmMessage가 끝난 후 실행되도록 수정
    const proceedAfterConfirm = (confirmed: boolean) => {
      oilBat = confirmed;  // 확인 결과에 따라 oilBat 설정

      if (selectedRowData.odrStsCd == 'ODR004') {
        conVo.odrStsCd = 'ODR004'
      } else if (selectedRowData.odrStsCd == 'ODR001') {
        conVo.odrStsCd = 'ODR001'
      } else {
        conVo.odrStsCd = 'ODR003,ODR006,ODR007';
      }

      const codeVo = new CmmDetailCodeVo();
      let rentloffname, rentloffjuso, rentloffphone;
      codeVo.comnCd = 'POT_0070';

      this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          if (element.cdVdval == selectedRowData.rentlOffCd) {
            rentloffname = element.userDefnVdval1;
            rentloffjuso = element.userDefnVdval2;
            rentloffphone = element.userDefnVdval3;
          }
        }

        const coContractPrint = Number(this.cmmCodeService.getParam('P_PRINT_CONTRACT'));
        const checkIf = this.cmmCodeService.getParam('P_PRINT_CHECK') === 'Y';
        const conIf = this.cmmCodeService.getParam('P_PRINT_WORKCON') === 'Y';
        const oilIf = this.cmmCodeService.getParam('P_PRINT_OIL') === 'Y';

        this.potRtmtReceService.selectRcecPrintList(conVo).subscribe((res) => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            res.resultList.forEach((element: any) => {
              element.dlvryTypeCd = element.dlvryType;
              element.dutyFreeFuelCd = element.dutyFreeFuel;
              element.payMethCd = this.cmmCodeService.getCode('POT_0071', element.payMethCd);
              element.rentlOffCd = this.cmmCodeService.getCode('POT_0070', 'OFF001');
              element.usgTpCd = this.cmmCodeService.getCode('COM_0102', element.usgTpCd);
              element.wkLoadUnit = element.wkLoadUnitCd;
              element.login = this.cmmLoginService.loginVo.rentlOffCd;
              element.wkLoadUnitCd = this.cmmCodeService.getCode('POT_0081', element.wkLoadUnitCd);
              element.dlvryType = this.cmmCodeService.getCode('RTM_0002', element.dlvryType);
              element.dutyFreeFuel = this.cmmCodeService.getCode('COM_0116', element.dutyFreeFuel);
              element.mbrLvlCd = this.cmmCodeService.getCode('POT_0065', element.mbrLvlCd);

              if (element.odrStsCd == "ODR001") {
                element.dlvryDt = String(selectedRowData.dlvryDt);
                element.dlvryDt = element.dlvryDt.replace(/\s00:00:00$/, "");
              }
              element.checkIf = checkIf;
              element.conIf = conIf;
              element.oilIf = oilIf;
              element.oilBat = oilBat;
              element.coContractPrint = coContractPrint;
              element.rentloffname = rentloffname;
              element.rentloffjuso = rentloffjuso;
              element.rentloffphone = rentloffphone;

              element.phoneNumber =
                element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
              if (element.phoneNumber === '--') element.phoneNumber = '';
              element.mobileNumber =
                element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
              if (element.mobileNumber === '--') element.mobileNumber = '';
              element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            });

            const tmp = res.resultList.find(
              (element: any) => element.rcptSeq === selectedRowData.rcptSeq
            );
            const tmpIndex = res.resultList.indexOf(tmp);
            if (tmpIndex !== -1) {
              [res.resultList[0], res.resultList[tmpIndex]] = [
                res.resultList[tmpIndex],
                res.resultList[0],
              ];
            }

            this.batchOutputService.batchOutputPrint(res.resultList);
          }
        });
      });
    };

    // ✅ confirmMessage의 콜백 안에서 proceedAfterConfirm을 실행
    if (oilBat && oil_1) {
      this.formUtil.confirmMessage(
        proceedAfterConfirm,  // 콜백 함수로 넘김
        `면세유 신청서도 같이 출력하시겠습니까?`,
        "T_INFO"
      );
    } else {
      proceedAfterConfirm(false); // oilBat이 처음부터 false라면 바로 실행
    }
  }

  //단일출력
  processAndPrintOne(selectedRowData: any): void {
    let conVo = new PotRtmtReceVo();
    conVo.ycgMbrNo = selectedRowData.ycgMbrNo;
    conVo.rentBgnYmd = selectedRowData.rentBgnYmd;
    conVo.rentEndYmd = selectedRowData.rentEndYmd;
    conVo.rentlOffCd = selectedRowData.rentlOffCd;
    conVo.rentlTpCd = selectedRowData.rentlTpCd;
    const reserveRentl = this.cmmCodeService.getParam('P_RESERVE_RENTL') === 'Y';
    let oilBat = this.cmmCodeService.getParam('P_PRINT_OIL_BAT') === 'Y';
    let oil_1 = ["OIL0001", "OIL0002"].includes(selectedRowData.dutyFreeFuel);

    // ✅ formUtil.confirmMessage가 끝난 후 실행되도록 수정
    const proceedAfterConfirm = (confirmed: boolean) => {
      oilBat = confirmed;  // 확인 결과에 따라 oilBat 설정

      if (selectedRowData.odrStsCd == 'ODR004') {
        conVo.odrStsCd = 'ODR004'
      } else if (selectedRowData.odrStsCd == 'ODR001') {
        conVo.odrStsCd = 'ODR001'
      } else {
        conVo.odrStsCd = 'ODR003,ODR006,ODR007';
      }

      const codeVo = new CmmDetailCodeVo();
      let rentloffname, rentloffjuso, rentloffphone;
      codeVo.comnCd = 'POT_0070';

      this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          if (element.cdVdval == selectedRowData.rentlOffCd) {
            rentloffname = element.userDefnVdval1;
            rentloffjuso = element.userDefnVdval2;
            rentloffphone = element.userDefnVdval3;
          }
        }

        const coContractPrint = Number(this.cmmCodeService.getParam('P_PRINT_CONTRACT'));
        const checkIf = this.cmmCodeService.getParam('P_PRINT_CHECK') === 'Y';
        const conIf = this.cmmCodeService.getParam('P_PRINT_WORKCON') === 'Y';
        const oilIf = this.cmmCodeService.getParam('P_PRINT_OIL') === 'Y';

        this.potRtmtReceService.selectRcecPrintList(conVo).subscribe((res) => {
          if (ArrayUtil.isNotEmpty(res.resultList)) {
            res.resultList.forEach((element: any) => {
              element.dlvryTypeCd = element.dlvryType;
              element.dutyFreeFuelCd = element.dutyFreeFuel;
              element.payMethCd = this.cmmCodeService.getCode('POT_0071', element.payMethCd);
              element.rentlOffCd = this.cmmCodeService.getCode('POT_0070', 'OFF001');
              element.usgTpCd = this.cmmCodeService.getCode('COM_0102', element.usgTpCd);
              element.wkLoadUnit = element.wkLoadUnitCd;
              element.login = this.cmmLoginService.loginVo.rentlOffCd;
              element.wkLoadUnitCd = this.cmmCodeService.getCode('POT_0081', element.wkLoadUnitCd);
              element.dlvryType = this.cmmCodeService.getCode('RTM_0002', element.dlvryType);
              element.dutyFreeFuel = this.cmmCodeService.getCode('COM_0116', element.dutyFreeFuel);
              element.mbrLvlCd = this.cmmCodeService.getCode('POT_0065', element.mbrLvlCd);

              if (element.odrStsCd == "ODR001") {
                element.dlvryDt = String(selectedRowData.dlvryDt);
                element.dlvryDt = element.dlvryDt.replace(/\s00:00:00$/, "");
              }
              element.checkIf = checkIf;
              element.conIf = conIf;
              element.oilIf = oilIf;
              element.oilBat = oilBat;
              element.coContractPrint = coContractPrint;
              element.rentloffname = rentloffname;
              element.rentloffjuso = rentloffjuso;
              element.rentloffphone = rentloffphone;

              element.phoneNumber =
                element.phNoFst + '-' + element.phNoMdl + '-' + element.phNoLst;
              if (element.phoneNumber === '--') element.phoneNumber = '';
              element.mobileNumber =
                element.celPhFst + '-' + element.celPhMdl + '-' + element.celPhLst;
              if (element.mobileNumber === '--') element.mobileNumber = '';
              element.rcptDt = PipeUtil.timestamp(element.rcptDt);
            });

            const tmp = res.resultList.find(
              (element: any) => element.rcptSeq === selectedRowData.rcptSeq
            );
            const tmpIndex = res.resultList.indexOf(tmp);
            if (tmpIndex !== -1) {
              [res.resultList[0], res.resultList[tmpIndex]] = [
                res.resultList[tmpIndex],
                res.resultList[0],
              ];
            }

            res.resultList = res.resultList.slice(0, 1);

            this.batchOutputService.batchOutputPrint(res.resultList);
          }
        });
      });
    };

    // ✅ confirmMessage의 콜백 안에서 proceedAfterConfirm을 실행
    if (oilBat && oil_1) {
      this.formUtil.confirmMessage(
        proceedAfterConfirm,  // 콜백 함수로 넘김
        `면세유 신청서도 같이 출력하시겠습니까?`,
        "T_INFO"
      );
    } else {
      proceedAfterConfirm(false); // oilBat이 처음부터 false라면 바로 실행
    }
  }

  //임대차계약서 출력
  processAndPrint(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));

    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    codeVo.comnCd = 'POT_0070';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        if (element.cdVdval == param.rentlOffCd) {
          rentloffname = element.userDefnVdval1;
          rentloffjuso = element.userDefnVdval2;
          rentloffphone = element.userDefnVdval3;
        }
      }
      param.dlvryTypeCd = param.dlvryType;
      param.payMethCd = this.cmmCodeService.getCode('POT_0071', param.payMethCd);
      param.rentlOffCd = this.cmmCodeService.getCode('POT_0070', param.rentlOffCd);
      param.usgTpCd = this.cmmCodeService.getCode('COM_0102', param.usgTpCd);
      param.wkLoadUnitCd = this.cmmCodeService.getCode('POT_0081', param.wkLoadUnitCd);
      param.dlvryType = this.cmmCodeService.getCode('RTM_0002', param.dlvryType);
      param.dutyFreeFuel = this.cmmCodeService.getCode('COM_0116', param.dutyFreeFuel);
      param.mbrLvlCd = this.cmmCodeService.getCode('POT_0065', param.mbrLvlCd);
      param.login = this.cmmLoginService.loginVo.rentlOffCd;
      param.rentloffname = rentloffname;
      param.rentloffjuso = rentloffjuso;
      param.rentloffphone = rentloffphone;

      param.phoneNumber = param.phNoFst + '-' + param.phNoMdl + '-' + param.phNoLst;
      if (param.phoneNumber === '--') param.phoneNumber = '';

      param.mobileNumber = param.celPhFst + '-' + param.celPhMdl + '-' + param.celPhLst;
      if (param.mobileNumber === '--') param.mobileNumber = '';

      this.leaseAgreementService.leaseAgreementPrint(param);
    });
  }

  //체크리스트 출력
  processAndPrintCheck(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));

    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    codeVo.comnCd = 'POT_0070';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        if (element.cdVdval == param.rentlOffCd) {
          rentloffname = element.userDefnVdval1;
          rentloffjuso = element.userDefnVdval2;
          rentloffphone = element.userDefnVdval3;
          console.log(element.userDefnVdval1);
        }
      }
      param.rentloffname = rentloffname;
      param.rentloffjuso = rentloffjuso;
      param.rentloffphone = rentloffphone;
      param.payMethCd = this.cmmCodeService.getCode('POT_0071', param.payMethCd);
      param.phoneNumber = `${param.phNoFst}-${param.phNoMdl}-${param.phNoLst}`;
      if (param.phoneNumber === '--') param.phoneNumber = '';
      param.mobileNumber = `${param.celPhFst}-${param.celPhMdl}-${param.celPhLst}`;
      if (param.mobileNumber === '--') param.mobileNumber = '';

      this.checkListService.checkListPrint(param);
    });
  }

  //면세유 신청서출력
  processAndPrintOil(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));

    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    codeVo.comnCd = 'POT_0070';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        if (element.cdVdval == param.rentlOffCd) {
          rentloffname = element.userDefnVdval1;
          rentloffjuso = element.userDefnVdval2;
          rentloffphone = element.userDefnVdval3;
        }
      }
      param.rentloffname = rentloffname;
      param.rentloffjuso = rentloffjuso;
      param.rentloffphone = rentloffphone;
      param.payMethCd = this.cmmCodeService.getCode("POT_0071", param.payMethCd);
      param.rentlOffCd = this.cmmCodeService.getCode("POT_0070", param.rentlOffCd);
      param.usgTpCd = this.cmmCodeService.getCode("COM_0102", param.usgTpCd);
      param.dutyFreeFuel = this.cmmCodeService.getCode("COM_0116", param.dutyFreeFuel);
      param.rentlTime = param.rentlPerd * 8;
      param.phoneNumber =
        param.phNoFst + "-" + param.phNoMdl + "-" + param.phNoLst;
      if (param.phoneNumber === "--") param.phoneNumber = "";
      param.mobileNumber =
        param.celPhFst + "-" + param.celPhMdl + "-" + param.celPhLst;
      if (param.mobileNumber === "--") param.mobileNumber = "";

      this.taxFreeoilService.taxPreeOilPrint(param);
    });
  }

  //운송서비스신청서 출력
  processAndPrintTrans(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));


    let memberVo = new PotMbmtMemberVo();
    memberVo.ycgNo = param.ycgMbrNo;
    this.potSymtMemberService.searchMember(memberVo).subscribe(res1 => {
      param.dlvryCount = res1.resultList[0].dlvryCount + " 회";
      const codeVo = new CmmDetailCodeVo();
      let rentloffname;
      let rentloffjuso;
      let rentloffphone;
      codeVo.comnCd = 'POT_0070';
      this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
        for (let index = 0; index < res.resultList.length; index++) {
          const element = res.resultList[index];
          if (element.cdVdval == param.rentlOffCd) {
            rentloffname = element.userDefnVdval1;
            rentloffjuso = element.userDefnVdval2;
            rentloffphone = element.userDefnVdval3;
          }
        }
        param.rentloffname = rentloffname;
        param.rentloffjuso = rentloffjuso;
        param.rentloffphone = rentloffphone;
        param.payMethCd = this.cmmCodeService.getCode("POT_0071", param.payMethCd);
        param.phoneNumber =
          param.phNoFst + "-" + param.phNoMdl + "-" + param.phNoLst;
        if (param.phoneNumber === "--") param.phoneNumber = "";
        param.mobileNumber =
          param.celPhFst + "-" + param.celPhMdl + "-" + param.celPhLst;
        if (param.mobileNumber === "--") param.mobileNumber = "";

        this.transportAppService.transportAppPrint(param);
      });
    });
  }

  //개인정보수집이용동의서 출력
  processAndPrintPersonal(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));

    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    codeVo.comnCd = 'POT_0070';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res => {
      for (let index = 0; index < res.resultList.length; index++) {
        const element = res.resultList[index];
        if (element.cdVdval == param.rentlOffCd) {
          rentloffname = element.userDefnVdval1;
          rentloffjuso = element.userDefnVdval2;
          rentloffphone = element.userDefnVdval3;
        }
      }
      param.rentloffname = rentloffname;
      param.rentloffjuso = rentloffjuso;
      param.rentloffphone = rentloffphone;
      param.phoneNumber =
        param.phNoFst + "-" + param.phNoMdl + "-" + param.phNoLst;
      if (param.phoneNumber === "--") param.phoneNumber = "";
      param.mobileNumber =
        param.celPhFst + "-" + param.celPhMdl + "-" + param.celPhLst;
      if (param.mobileNumber === "--") param.mobileNumber = "";

      this.personalInfoService.personalInfoPrint(param);
    });
  }

  //농작업대행 신청서 
  processAndPrintAgency(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));

    console.log("param", param);

    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    codeVo.comnCd = 'POT_0070';
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
      for (let index = 0; index < res1.resultList.length; index++) {
        const element = res1.resultList[index];
        if (element.cdVdval == param.rentlOffCd) {
          rentloffname = element.userDefnVdval1;
          rentloffjuso = element.userDefnVdval2;
          rentloffphone = element.userDefnVdval3;
        }
      }
      param.rentloffname = rentloffname;
      param.rentloffjuso = rentloffjuso;
      param.rentloffphone = rentloffphone;
      param.insrList = this.cmmCodeService.getCode("COM_0088", param.insrList);
      param.login = this.cmmLoginService.loginVo.rentlOffCd;
      param.payMethCd = this.cmmCodeService.getCode("POT_0071", param.payMethCd);
      param.rentlOffCd = this.cmmCodeService.getCode("POT_0070", param.rentlOffCd);
      param.usgTpCd = this.cmmCodeService.getCode("COM_0102", param.usgTpCd);
      param.wkLoadUnitCd = this.cmmCodeService.getCode("POT_0081", param.wkLoadUnitCd);
      param.dlvryType = this.cmmCodeService.getCode("RTM_0002", param.dlvryType);
      param.phoneNumber =
        param.phNoFst + "-" + param.phNoMdl + "-" + param.phNoLst;
      if (param.phoneNumber === "--") param.phoneNumber = "";
      param.mobileNumber =
        param.celPhFst + "-" + param.celPhMdl + "-" + param.celPhLst;
      if (param.mobileNumber === "--") param.mobileNumber = "";
      
      this.workagencyAppService.workagencyAppPrint(param);

    });


  }

  //안전 신청서
  processAndPrintSafe(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));

    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    codeVo.comnCd = 'POT_0070';
    const rcptSeq = param.ycgNo;
    this.cmmCodeService.selectCodeList(codeVo).subscribe(res1 => {
      for (let index = 0; index < res1.resultList.length; index++) {
        const element = res1.resultList[index];
        if (element.cdVdval == param.rentlOffCd) {
          rentloffname = element.userDefnVdval1;
          rentloffjuso = element.userDefnVdval2;
          rentloffphone = element.userDefnVdval3;
        }
      }
      param.rentloffname = rentloffname;
      param.rentloffjuso = rentloffjuso;
      param.rentloffphone = rentloffphone;
      param.insrList = this.cmmCodeService.getCode("COM_0088", param.insrList);
      param.login = this.cmmLoginService.loginVo.rentlOffCd;
      param.payMethCd = this.cmmCodeService.getCode("POT_0071", param.payMethCd);
      param.rentlOffCd = this.cmmCodeService.getCode("POT_0070", param.rentlOffCd);
      param.usgTpCd = this.cmmCodeService.getCode("COM_0102", param.usgTpCd);
      param.wkLoadUnitCd = this.cmmCodeService.getCode("POT_0081", param.wkLoadUnitCd);
      param.dlvryType = this.cmmCodeService.getCode("RTM_0002", param.dlvryType);
      param.phoneNumber =
        param.phNoFst + "-" + param.phNoMdl + "-" + param.phNoLst;
      if (param.phoneNumber === "--") param.phoneNumber = "";
      param.mobileNumber =
        param.celPhFst + "-" + param.celPhMdl + "-" + param.celPhLst;
      if (param.mobileNumber === "--") param.mobileNumber = "";

      this.safeTreatmentService.safeTreatmentPrint(param);
    });
  }
}
