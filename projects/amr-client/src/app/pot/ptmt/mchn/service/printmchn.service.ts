import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { PotPtmtMchnVo } from "../model/pot-ptmt-mchn-vo";
import {
  CmmCodeService,
  ArrayUtil,
  PipeUtil,
  CmmDetailCodeVo,
  ObjectUtil,
} from "cmm-lib";
import { PotPtmtMchnService } from "./pot-ptmt-mchn.service";
import { parseMarker } from "@fullcalendar/core/internal";
import { NumberFormatStyle } from "@angular/common";
import { PotPtmtRepaService } from "../../repa/ptmt-repa-mgr/service/pot-ptmt-repa.service";
import { PotPtmtRepaVo } from "../../repa/ptmt-repa-mgr/model/pot-ptmt-repa-vo";
import { MchnManagementService } from "../../../com/service/mchn-management.service";
import { InsuranceAppService } from "../../../com/service/insurance-app.service";

@Injectable({
  providedIn: "root",
})
export class PrintmchnService {
  constructor(
    private cmmCodeService: CmmCodeService,
    private potPtmtMchnService: PotPtmtMchnService,
    private mchnManagementService: MchnManagementService,
    private insuranceAppService: InsuranceAppService,
    private potPtmtRepaService: PotPtmtRepaService,
  ) { }

  //보험사 제출 서류
  processAndPrint(selectedRowData: any): any {
    const param = JSON.parse(JSON.stringify(selectedRowData));
    console.log("param", param);
    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    let countdly;
    let sumdly;
    let govper;
    let prvper;
    let ctyper;
    let ectper;
    let test;
    codeVo.comnCd = "POT_0070";
    this.cmmCodeService.selectCodeList(codeVo).subscribe((res1) => {
      this.potPtmtMchnService.selectTrng(param).subscribe((res) => {
        if (ObjectUtil.isNotEmpty(res.resultVo)) {
          const element1 = res.resultVo;
          param.usgTpCd = element1.usgTpCd;
          param.amdType = element1.amdType;
          param.drblTrm = element1.drblTrm;
          param.govSpptRate = element1.govSpptRate;
          param.prvSpptRate = element1.prvSpptRate;
          param.ctySpptRate = element1.ctySpptRate;
          param.etcRate = element1.etcRate;
          param.dlyRentlCnt = element1.dlyRentlCnt;
          param.purchsAmt = element1.purchsAmt;
          param.maxRentlCnt = element1.maxRentlCnt;

          param.govper = param.purchsAmt * (param.govSpptRate / 100);
          param.prvper = param.purchsAmt * (param.prvSpptRate / 100);
          param.ctyper = param.purchsAmt * (param.ctySpptRate / 100);
          param.ectper = param.purchsAmt * (param.etcRate / 100);


        }

        for (let index = 0; index < res1.resultList.length; index++) {
          const element = res1.resultList[index];
          if (element.cdVdval == param.rentlOffCd) {
            rentloffname = element.userDefnVdval1;
            rentloffjuso = element.userDefnVdval2;
            rentloffphone = element.userDefnVdval3;
          }
        }

        param.payMethCd = this.cmmCodeService.getCode(
          "POT_0071",
          param.payMethCd
        );

        param.rentlOffCd = this.cmmCodeService.getCode(
          "POT_0070",
          param.rentlOffCd
        );

        param.usgTpCd = this.cmmCodeService.getCode("COM_0102", param.usgTpCd);
        console.log("akwlakr", param.usgTpCd);
        param.wkLoadUnitCd = this.cmmCodeService.getCode(
          "POT_0081",
          param.wkLoadUnitCd
        );


        param.dlvryType = this.cmmCodeService.getCode(
          "RTM_0002",
          param.dlvryType
        );


        param.dutyFreeFuel = this.cmmCodeService.getCode(
          "COM_0116",
          param.dutyFreeFuel
        );

        param.mbrLvlCd = this.cmmCodeService.getCode(
          "POT_0065",
          param.mbrLvlCd
        );
        param.rentloffname = rentloffname;
        param.rentloffjuso = rentloffjuso;
        param.rentloffphone = rentloffphone;

        param.phoneNumber =
          param.phNoFst + "-" + param.phNoMdl + "-" + param.phNoLst;
        if (param.phoneNumber === "--") param.phoneNumber = "";

        param.mobileNumber =
          param.celPhFst + "-" + param.celPhMdl + "-" + param.celPhLst;
        if (param.mobileNumber === "--") param.mobileNumber = "";


        const printParam = {
          printParam: param,
          printComponent: "RtPoti0122004a01Component",
          txtParam: "CODE2",
          sadRefNo: "RtPoti0122004a01Component",
          dateParam: "20180517",
          numParam: 12345,
          numParam2: 0.12,
        };
        this.insuranceAppService.insuranceAppPrint(param);
      });
    });
  }

  mchnManagePrint(selectedRowData: any): any {
    let param = JSON.parse(JSON.stringify(selectedRowData));
    const mchnVo = new PotPtmtMchnVo();
    mchnVo.mchnId = param.mchnId;
    const codeVo = new CmmDetailCodeVo();
    let rentloffname;
    let rentloffjuso;
    let rentloffphone;
    codeVo.comnCd = "POT_0070";
    this.cmmCodeService.selectCodeList(codeVo).subscribe((res1) => {
      this.potPtmtMchnService.selectTrng(mchnVo).subscribe((res) => {
        param = res.resultVo;
        console.log(param);
        param.govper = PipeUtil.number(param.purchsAmt * (param.govSpptRate / 100));
        param.prvper = PipeUtil.number(param.purchsAmt * (param.prvSpptRate / 100));
        param.ctyper = PipeUtil.number(param.purchsAmt * (param.ctySpptRate / 100));
        param.ectper = PipeUtil.number(param.purchsAmt * (param.etcRate / 100));
        param.purchsAmt = PipeUtil.number(param.purchsAmt);
        for (let index = 0; index < res1.resultList.length; index++) {
          const element = res1.resultList[index];
          if (element.cdVdval == param.rentlOffCd) {
            rentloffname = element.userDefnVdval1;
            rentloffjuso = element.userDefnVdval2;
            rentloffphone = element.userDefnVdval3;
          }
        }

        param.payMethCd = this.cmmCodeService.getCode(
          "POT_0071",
          param.payMethCd
        );

        param.rentlOffCd = this.cmmCodeService.getCode(
          "POT_0070",
          param.rentlOffCd
        );

        param.usgTpCd = this.cmmCodeService.getCode("COM_0102", param.usgTpCd);
        console.log("akwlakr", param.usgTpCd);
        param.wkLoadUnitCd = this.cmmCodeService.getCode(
          "POT_0081",
          param.wkLoadUnitCd
        );


        param.dlvryType = this.cmmCodeService.getCode(
          "RTM_0002",
          param.dlvryType
        );


        param.dutyFreeFuel = this.cmmCodeService.getCode(
          "COM_0116",
          param.dutyFreeFuel
        );

        param.mbrLvlCd = this.cmmCodeService.getCode(
          "POT_0065",
          param.mbrLvlCd
        );
        param.rentloffname = rentloffname;
        param.rentloffjuso = rentloffjuso;
        param.rentloffphone = rentloffphone;

        param.phoneNumber =
          param.phNoFst + "-" + param.phNoMdl + "-" + param.phNoLst;
        if (param.phoneNumber === "--") param.phoneNumber = "";

        param.mobileNumber =
          param.celPhFst + "-" + param.celPhMdl + "-" + param.celPhLst;
        if (param.mobileNumber === "--") param.mobileNumber = "";

        this.mchnManagementService.MchnManagementPrint(param);
      });
    });
  }
}
