import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComModule } from '../com/com.module';
import { PotRoutingModule } from './pot-routing.module';

import { PotLblPopupComponent } from './com/popup/pot-lbl-popup/pot-lbl-popup.component';

import { PotMypt0101001Component, PotMypt0101001ResolveService } from './mypt/mypage/pot-mypt0101001/pot-mypt0101001.component';
import { PotMypt0101002Component, PotMypt0101002ResolveService } from './mypt/mypage/pot-mypt0101002/pot-mypt0101002.component';
import { PotMypt0101003Component, PotMypt0101003ResolveService } from './mypt/mypage/pot-mypt0101003/pot-mypt0101003.component';
import { PotMypt0101004Component } from './mypt/mypage/pot-mypt0101004/pot-mypt0101004.component';
import { PotMypt0101005Component, PotMypt0101005ResolveService } from './mypt/mypage/pot-mypt0101005/pot-mypt0101005.component';
import { PotMypt0105001Component, PotMypt0105001ResolveService } from './mypt/cmmn/pot-mypt0105001/pot-mypt0105001.component';
import { PotMypt0105002Component, PotMypt0105002ResolveService } from './mypt/cmmn/pot-mypt0105002/pot-mypt0105002.component';
import { PotMypt0105003Component, PotMypt0105003ResolveService } from './mypt/cmmn/pot-mypt0105003/pot-mypt0105003.component';
import { PotMypt0105004Component, PotMypt0105004ResolveService } from './mypt/cmmn/pot-mypt0105004/pot-mypt0105004.component';
import { PotMypt0105005Component, PotMypt0105005ResolveService } from './mypt/cmmn/pot-mypt0105005/pot-mypt0105005.component';
import { PotMypt0106001Component, PotMypt0106001ResolveService } from './mypt/sdbk/pot-mypt0106001/pot-mypt0106001.component';

import { PotPtmt0204001Component, PotPtmt0204001ResolveService } from './ptmt/auth/pot-ptmt0204001/pot-ptmt0204001.component';
import { PotPtmt0204002Component, PotPtmt0204002ResolveService } from './ptmt/auth/pot-ptmt0204002/pot-ptmt0204002.component';
import { PotPtmt0204003Component, PotPtmt0204003ResolveService } from './ptmt/auth/pot-ptmt0204003/pot-ptmt0204003.component';
import { PotPtmt0204004Component, PotPtmt0204004ResolveService } from './ptmt/auth/pot-ptmt0204004/pot-ptmt0204004.component';
import { PotPtmt0204005Component, PotPtmt0204005ResolveService } from './ptmt/auth/pot-ptmt0204005/pot-ptmt0204005.component';
import { PotPtmt0204006Component, PotPtmt0204006ResolveService } from './ptmt/auth/pot-ptmt0204006/pot-ptmt0204006.component';
import { PotPtmt0204007Component } from './ptmt/auth/pot-ptmt0204007/pot-ptmt0204007.component';

import { PotPtmt0207001Component, PotPtmt0207001ResolveService } from './ptmt/cd/pot-ptmt0207001/pot-ptmt0207001.component';

import { PotPtmt0209001Component, PotPtmt0209001ResolveService } from './ptmt/cmmn/pot-ptmt0209001/pot-ptmt0209001.component';
import { PotPtmt0209002Component, PotPtmt0209002ResolveService } from './ptmt/cmmn/pot-ptmt0209002/pot-ptmt0209002.component';
import { PotPtmt0209003Component, PotPtmt0209003ResolveService } from './ptmt/cmmn/pot-ptmt0209003/pot-ptmt0209003.component';
import { PotPtmt0209004Component, PotPtmt0209004ResolveService } from './ptmt/cmmn/pot-ptmt0209004/pot-ptmt0209004.component';
import { PotPtmt0209005Component, PotPtmt0209005ResolveService } from './ptmt/cmmn/pot-ptmt0209005/pot-ptmt0209005.component';
import { PotPtmt0209006Component, PotPtmt0209006ResolveService } from './ptmt/cmmn/pot-ptmt0209006/pot-ptmt0209006.component';
import { PotPtmt0210001Component, PotPtmt0210001ResolveService } from './ptmt/sdbk/pot-ptmt0210001/pot-ptmt0210001.component';
import { PotPtmt0210002Component, PotPtmt0210002ResolveService } from './ptmt/sdbk/pot-ptmt0210002/pot-ptmt0210002.component';
import { PotPtmt0501001Component, PotPtmt0501001ResolveService } from './ptmt/crpt/pot-ptmt0501001/pot-ptmt0501001.component';

import { PotSymt0301001Component, PotSymt0301001ResolveService } from './symt/gsn/pot-symt0301001/pot-symt0301001.component';
import { PotSymt0304001Component, PotSymt0304001ResolveService } from './symt/emlsms/pot-symt0304001/pot-symt0304001.component';
import { PotSymt0304003Component, PotSymt0304003ResolveService } from './symt/emlsms/pot-symt0304003/pot-symt0304003.component';
import { PotSymt0306001Component, PotSymt0306001ResolveService } from './symt/prmt/pot-symt0306001/pot-symt0306001.component';
import { PotSymt0305001Component, PotSymt0305001ResolveService } from './symt/msglbl/pot-symt0305001/pot-symt0305001.component';
import { PotSymt0305002Component, PotSymt0305002ResolveService } from './symt/msglbl/pot-symt0305002/pot-symt0305002.component';
import { PotMypt0106002Component, PotMypt0106002ResolveService } from './mypt/sdbk/pot-mypt0106002/pot-mypt0106002.component';
import { PotMypt0106003Component } from './mypt/sdbk/pot-mypt0106003/pot-mypt0106003.component';
import { PotPtmt0209002DComponent } from './ptmt/cmmn/pot-ptmt0209002-d/pot-ptmt0209002-d.component';
import { SymtMemberMgrComponent, SymtMemberMgrResolveService } from './symt/mbmt/symt-member-mgr/symt-member-mgr.component';
import { RtmtTrngInfoComponent, RtmtTrngInfoResolveService } from './rtmt/trng/rtmt-trng-info/rtmt-trng-info.component';
import { RtmtTrngInfoDComponent, RtmtTrngInfoDResolveService } from './rtmt/trng/rtmt-trng-info-d/rtmt-trng-info-d.component';
import { SymtMemberMgrDComponent, SymtMemberMgrDResolveService } from './symt/mbmt/symt-member-mgr-d/symt-member-mgr-d.component';
import { PtmtPartsMgrComponent, PtmtPartsMgrResolveService } from './ptmt/part/ptmt-parts-mgr/ptmt-parts-mgr.component';
import { PtmtPartsMgrDComponent, PtmtPartsMgrDResolveService } from './ptmt/part/ptmt-parts-mgr-d/ptmt-parts-mgr-d.component';
import { PtmtPartsInoDComponent, PtmtPartsInoDResolveService } from './ptmt/part/ptmt-parts-ino-d/ptmt-parts-ino-d.component';
import { BussPartnerMgrComponent, BussPartnerMgrResolveService } from './prtmt/bupa/buss-partner-mgr/buss-partner-mgr.component';
import { BussPartnerMgrDComponent, BussPartnerMgrDResolveService } from './prtmt/bupa/buss-partner-mgr-d/buss-partner-mgr-d.component';
import { RtmtNtcMgrComponent, RtmtNtcMgrResolveService } from './rtmt/comu/rtmt-ntc-mgr/rtmt-ntc-mgr.component';
import { RtmtNtcMgrDComponent, RtmtNtcMgrDResolveService } from './rtmt/comu/rtmt-ntc-mgr-d/rtmt-ntc-mgr-d.component';
import { RepaMgrDComponent, RepaMgrDResolveService } from './ptmt/repa/ptmt-repa-mgr/ptmt-repa-mgr-d/ptmt-repa-mgr-d.component';
import { RepaMgrComponent, RepaMgrResolveService } from './ptmt/repa/ptmt-repa-mgr/ptmt-repa-mgr/ptmt-repa-mgr.component';
import { MchnMgrDComponent, MchnMgrDResolveService } from './ptmt/mchn/ptmt-mchn-mgr-d/ptmt-mchn-mgr-d.component';
import { MchnMgrComponent, MchnMgrResolveService } from './ptmt/mchn/ptmt-mchn-mgr/ptmt-mchn-mgr.component';
import { RtmtMkrMgrDComponent, RtmtMkrMgrDResolveService } from './rtmt/mkr/rtmt-mkr-mgr-d/rtmt-mkr-mgr-d.component';
import { RtmtMkrMgrComponent, RtmtMkrMgrResolveService } from './rtmt/mkr/rtmt-mkr-mgr/rtmt-mkr-mgr.component';
import { RtmtReceMgrDComponent, RtmtReceDResolveService } from './rtmt/rece/rtmt-rece-mgr-d/rtmt-rece-mgr-d.component';
import { RtmtReceMgrComponent, RtmtReceMgrResolveService } from './rtmt/rece/rtmt-rece-mgr/rtmt-rece-mgr.component';
import { PtmtMchnCodeComponent } from './ptmt/mchn/ptmt-mchn-code/ptmt-mchn-code.component';
import { PtmtMchnCodeDComponent, PtmtMchnCodeDResolveService } from './ptmt/mchn/ptmt-mchn-code-d/ptmt-mchn-code-d.component';
import { SigcaptxModule } from '../sigcaptx/sigcaptx.module';
import { MbmtMemberMgrComponent, MbmtMemberMgrResolveService } from './rtmt/mbmt/mbmt-member-mgr/mbmt-member-mgr.component';
import { MbmtMemberMgrDComponent, MbmtMemberMgrDResolveService } from './rtmt/mbmt/mbmt-member-mgr-d/mbmt-member-mgr-d.component';
import { RtmtReceComMgrComponent, RtmtReceComMgrResolveService } from './rtmt/rece/rtmt-rece-com-mgr/rtmt-rece-com-mgr.component';
import { RtmtReceComMgrDComponent, RtmtReceComMgrDResolveService } from './rtmt/rece/rtmt-rece-com-mgr-d/rtmt-rece-com-mgr-d.component';
import { RtmtReceOutPopupComponent, RtmtReceOutPopupResolveService } from './rtmt/rece/rtmt-rece-out-popup/rtmt-rece-out-popup.component';
import { RtmtReceCancelPopupComponent, RtmtReceCancelPopupResolveService } from './rtmt/rece/rtmt-rece-cancel-popup/rtmt-rece-cancel-popup.component';
import { RtmtRecePayPopupComponent, RtmtRecePayPopupResolveService } from './rtmt/rece/rtmt-rece-pay-popup/rtmt-rece-pay-popup.component';
import { RtmtReceInPopupComponent, RtmtReceInPopupResolveService } from './rtmt/rece/rtmt-rece-in-popup/rtmt-rece-in-popup.component';
import { PtmtPartsInoComponent, PtmtPartsInoResolveService } from './ptmt/part/ptmt-parts-ino/ptmt-parts-ino.component';
import { PtmtPartsOutComponent, PtmtPartsOutResolveService } from './ptmt/repa/ptmt-parts-out/ptmt-parts-out.component';
import { PtmtPartsStateComponent, PtmtPartsStateResolveService } from './ptmt/part/ptmt-parts-state/ptmt-parts-state.component';
import { PtmtPartsOutPopupComponent, PtmtPartsOutPopupResolveService } from './ptmt/repa/ptmt-parts-out-popup/ptmt-parts-out-popup.component';
import { PtmtPartsInPopupComponent, PtmtPartsInPopupResolveService } from './ptmt/part/ptmt-parts-in-popup/ptmt-parts-in-popup.component';
import { RtmtReceMapPopupComponent, RtmtReceMapPopupResolveService } from './rtmt/rece/rtmt-rece-map-popup/rtmt-rece-map-popup.component';
import { PotMemberPopupComponent, PotMemberPopupResolveService } from './rtmt/mbmt/pot-member-popup/pot-member-popup.component';
import { RtmtReceMmPopupComponent, RtmtReceMmPopupResolveService } from './rtmt/rece/rtmt-rece-mm-popup/rtmt-rece-mm-popup.component';
import { RtmtReceMaintPopupComponent, RtmtReceMaintPopupResolveService } from './rtmt/rece/rtmt-rece-maint-popup/rtmt-rece-maint-popup.component';
import { RentalStateComponent, RentalStateResolveService } from './stat/rental-state/rental-state.component';
import { RtmtReceMgrServiceComponent, RtmtReceMgrServiceResolveService } from './rtmt/rece/rtmt-rece-mgr-service/rtmt-rece-mgr-service.component';
import { RemeMgrComponent, StatRemeMgrResolveService  } from './stat/reme-mgr/reme-mgr.component';
import { RentMgrComponent, StatrentMgrResolveService } from './stat/rent/rent-mgr/rent-mgr.component';
import { StateMgrComponent, StatStateMgrResolveService } from './stat/state/state-mgr/state-mgr.component';
import { RentStateComponent, StatRentStateResolveService } from './stat/rent-state/rent-state.component';
import { ReceDeliResolveService, RtmtReceDeliComponent } from './rtmt/rece/rtmt-rece-deli/rtmt-rece-deli.component';
import { RtmtReceDeliDComponent, RtmtReceDeliDResolveService } from './rtmt/rece/rtmt-rece-deli-d/rtmt-rece-deli-d.component';
import { RtmtReceOutDelPopupComponent, RtmtReceOutDelPopupResolveService } from './rtmt/rece/rtmt-rece-out-popup-del/rtmt-rece-out-del-popup.component';
import { DeliMgrComponent, StatDeliMgrResolveService } from './stat/deli-mgr/deli-mgr.component';
import { RtmtReceInDelPopupComponent, RtmtReceInDelPopupResolveService } from './rtmt/rece/rtmt-rece-in-del-popup/rtmt-rece-in-del-popup.component';
import { SymtLtleComponent, SymtReliLtResolveService } from './symt/reli/symt-ltle/symt-ltle.component';
import { SymtStleComponent, SymtReliStResolveService } from './symt/reli/symt-stle/symt-stle.component';
import { SamtStsaComponent, SamtStsaResolveService } from './samt/stsa/samt-stsa/samt-stsa.component';
import { SamtStsaDComponent, SamtStsaDResolveService } from './samt/stsa/samt-stsa-d/samt-stsa-d.component';
import { SymtPeimComponent, SymtPeimResolveService } from './symt/reli/symt-peim/symt-peim.component';
import { DlvryComMgrComponent, StatDlvryComMgrResolveService } from './stat/dlvry-com-mgr/dlvry-com-mgr.component';
import { PtmtPartsInoToursComponent, PtmtPartsInoToursResolveService } from './ptmt/part/ptmt-parts-ino-tours/ptmt-parts-ino-tours.component';
import { PtmtPartsInoToursDComponent, PtmtPartsInoToursDResolveService } from './ptmt/part/ptmt-parts-ino-tours-d/ptmt-parts-ino-tours-d.component';
import { RepaMgrToursDComponent, RepaMgrToursDResolveService} from './ptmt/repa/ptmt-repa-mgr-tours/ptmt-repa-mgr-tours-d/ptmt-repa-mgr-tours-d.component';
import { RepaMgrToursComponent, RepaMgrToursResolveService } from './ptmt/repa/ptmt-repa-mgr-tours/ptmt-repa-mgr-tours/ptmt-repa-mgr-tours.component';
import { PtmtPartsOutToursComponent, PtmtPartsOutToursResolveService } from './ptmt/repa/ptmt-parts-out-tours/ptmt-parts-out-tours.component';
import { PicturePopupComponent, PicturePopupResolveService } from './rtmt/mbmt/picture-popup/picture-popup.component';
import { ShowPicturePopupComponent, ShowPicturePopupResolveService } from './rtmt/mbmt/show-picture-popup/show-picture-popup.component';
import { MbmtMemberMgrNewComponent, MbmtMemberMgrNewResolveService } from './rtmt/mbmt/mbmt-member-mgr-new/mbmt-member-mgr-new.component';
import { RtmtWorkMgrComponent, RtmtWorkMgrResolveService } from './rtmt/work/rtmt-work-mgr/rtmt-work-mgr.component';
import { RtmtWorkCancelPopupComponent, RtmtWorkCancelPopupResolveService } from './rtmt/work/rtmt-work-cancel-popup/rtmt-work-cancel-popup.component';
import { RtmtWorkInPopupComponent, RtmtWorkInPopupResolveService } from './rtmt/work/rtmt-work-in-popup/rtmt-work-in-popup.component';
import { RtmtWorkOutPopupComponent, RtmtWorkOutPopupResolveService } from './rtmt/work/rtmt-work-out-popup/rtmt-work-out-popup.component';
import { RtmtWorkPayPopupComponent, RtmtWorkPayPopupResolveService } from './rtmt/work/rtmt-work-pay-popup/rtmt-work-pay-popup.component';
import { RtmtWorkMmPopupComponent, RtmtWorkMmPopupResolveService } from './rtmt/work/rtmt-work-mm-popup/rtmt-work-mm-popup.component';
import { RtmtWorkMaintPopupComponent, RtmtWorkMaintPopupResolveService } from './rtmt/work/rtmt-work-maint-popup/rtmt-work-maint-popup.component';
import { RtmtWorkMapPopupComponent, RtmtWorkMapPopupResolveService } from './rtmt/work/rtmt-work-map-popup/rtmt-rece-map-popup.component';
import { RtmtWorkOutDelPopupComponent, RtmtWorkOutDelPopupResolveService } from './rtmt/work/rtmt-work-out-popup-del/rtmt-work-out-del-popup.component';
import { RtmtWorkMgrDComponent, RtmtWorkDResolveService } from './rtmt/work/rtmt-work-mgr-d/rtmt-work-mgr-d.component';
import { RtmtWorkComMgrComponent, RtmtWorkComMgrResolveService} from './rtmt/work/rtmt-work-com-mgr/rtmt-work-com-mgr.component';
import { RtmtWorkComMgrDComponent, RtmtWorkComMgrDResolveService } from './rtmt/work/rtmt-work-com-mgr-d/rtmt-work-com-mgr-d.component';
import { RtmtArMgrComponent, RtmtArMgrResolveService } from './rtmt/ar/rtmt-ar-mgr/rtmt-ar-mgr.component';
import { PtmtPartsMgrToursComponent, PtmtPartsMgrToursResolveService } from './ptmt/part/ptmt-parts-mgr-tours/ptmt-parts-mgr-tours.component';
import { PtmtPartsMgrToursDComponent, PtmtPartsMgrToursDResolveService } from './ptmt/part/ptmt-parts-mgr-torus-d/ptmt-parts-mgr-tours-d.component';
import { RtmtReceDlvryDtPopupComponent, RtmtReceDlvryDtPopupResolveService } from './rtmt/rece/rtmt-rece-dlvryDt-popup/rtmt-rece-dlvryDt-popup.component';
import { StatPastMgrComponent, StatPastMgrResolveService } from './stat/past-mgr/past-mgr.component';
import { HolidayComponent, HoliDayResolveService } from './symt/hoilday/holiday/holiday.component';
import { RentStleComponent, RentStleResolveComponent } from './symt/reli/rent-stle/rent-stle.component';
import { PrintHistoryComponent, PrintHistoryResolveService } from './stat/print-history/print-history/print-history.component';
import { RtmtCardMgrComponent, RtmtCardMgrResolveService } from './rtmt/card/rtmt-ar-mgr/rtmt-card-mgr.component';
import { PtmtPartsStateToursComponent, PtmtPartsStateToursResolveService } from './ptmt/part/ptmt-parts-state-tours/ptmt-parts-state-tours.component';
import { PtmtPartsOutPopupToursComponent, PtmtPartsOutPopupToursResolveService } from './ptmt/repa/ptmt-parts-out-popup-tours/ptmt-parts-out-popup-tours.component';
import { SymtSmsMgrComponent, SymtSmsMgrResolveService } from './symt/sms/symt-sms-mgr/symt-sms-mgr.component';
import { SymtSmsMmPopupComponent, SymtSmsMmPopupResolveService } from './symt/sms/symt-sms-mm-popup/symt-sms-mm-popup.component';
import { cnfrmRntlPrintPopupComponent, cnfrmRntlPrintPopupResolveService} from './rtmt/mbmt/cnfrm-rntl-print-popup/cnfrm-rntl-print-popup.component';
import { StatRereMgrComponent, StatRereMgrResolveService } from './stat/rere-mgr/rere-mgr.component';
import { RtmtReceMonthlyStatusComponent, RtmtReceMonthlyStatusResolveService } from './rtmt/rece/rtmt-rece-monthly-status/rtmt-rece-monthly-status.component';
import { PermchnMgrComponent, PermchnMgrResolveService } from './stat/permchn-mgr/permchn-mgr/permchn-mgr.component';
import { PartOverallComponent, PartOverallResolveService } from './ptmt/part/part-overall/part-overall.component';
import { PtmtReprPayPopupComponent, PtmtReprPayPopupResolveService } from './ptmt/repa/prmt-repr-pay-popup/ptmt-repr-pay-popup.component';
import { PotSymtLogComponent, SymtLogResolveService } from './symt/log/log.component';
import { SymtLogPopupComponent, SymtLogPopupResolveService } from './symt/log/symt-log-popup/symt-log-popup.component';
import { GrpMchnMgrComponent, GrpMchnMgrResolveService } from './ptmt/mchn/grp-mchn-mgr/grp-mchn-mgr.component';
import { GrpMchnMgrDComponent, GrpMchnMgrDResolveService } from './ptmt/mchn/grp-mchn-mgr-d/grp-mchn-mgr-d.component';
import { PotMchnMasterPopupComponent } from './ptmt/mchn/pot-mchn-master-popup/pot-mchn-master-popup.component';



@NgModule({
  imports: [
    CommonModule,
    ComModule,
    PotRoutingModule,
    /* Third Party */
    SigcaptxModule
  ],
  declarations: [
    PotLblPopupComponent,

    PotMypt0101001Component,
    PotMypt0101002Component,
    PotMypt0101003Component,
    PotMypt0101004Component,
    PotMypt0101005Component,
    PotMypt0105001Component,
    PotMypt0105002Component,
    PotMypt0105003Component,
    PotMypt0105004Component,
    PotMypt0105005Component,
    PotMypt0106001Component,
    PotMypt0106002Component,

    PotPtmt0204001Component,
    PotPtmt0204002Component,
    PotPtmt0204003Component,
    PotPtmt0204004Component,
    PotPtmt0204005Component,
    PotPtmt0204006Component,
    PotPtmt0204007Component,
    PotPtmt0210002Component,
    PotPtmt0207001Component,
    PotPtmt0209001Component,
    PotPtmt0209002Component,
    PotPtmt0209003Component,
    PotPtmt0209004Component,
    PotPtmt0209005Component,
    PotPtmt0209006Component,
    PotPtmt0210001Component,
    PotPtmt0501001Component,

    PotSymt0301001Component,
    PotSymt0304001Component,
    PotSymt0304003Component,
    PotSymt0305001Component,
    PotSymt0305002Component,
    PotSymt0306001Component,
    PotMypt0106003Component,
    PotPtmt0209002DComponent,
    SymtMemberMgrComponent,
    RtmtTrngInfoComponent,
    RtmtTrngInfoDComponent,
    SymtMemberMgrDComponent,
    BussPartnerMgrComponent,
    BussPartnerMgrDComponent,
    RtmtNtcMgrComponent,
    RtmtNtcMgrDComponent,
    PtmtPartsMgrComponent,
    PtmtPartsMgrDComponent,
    PtmtPartsInoComponent,
    PtmtPartsStateComponent,
    PtmtPartsOutComponent,
    PtmtPartsInoDComponent,
    RepaMgrDComponent,
    RepaMgrComponent,
    MchnMgrDComponent,
    MchnMgrComponent,
    RtmtMkrMgrDComponent,
    RtmtMkrMgrComponent,
    RtmtArMgrComponent,
    RtmtCardMgrComponent,
    RtmtReceMgrDComponent,
    RtmtReceMgrComponent,
    PtmtMchnCodeComponent,
    PtmtMchnCodeDComponent,
    MbmtMemberMgrComponent,
    MbmtMemberMgrDComponent,
    RtmtReceComMgrComponent,
    RtmtReceComMgrDComponent,

    RtmtReceOutPopupComponent,
    RtmtReceOutDelPopupComponent,
    RtmtReceCancelPopupComponent,
    RtmtRecePayPopupComponent,
    RtmtReceInPopupComponent,
    RtmtReceInDelPopupComponent,
    PtmtPartsOutPopupComponent,
    PtmtPartsInPopupComponent,
    RtmtReceMapPopupComponent,
    PotMemberPopupComponent,
    RtmtReceMmPopupComponent,
    RtmtReceMaintPopupComponent,
    RtmtReceMgrServiceComponent,
    RtmtReceDeliComponent,
    RtmtReceDeliDComponent,

    RentalStateComponent,
    RemeMgrComponent,
    RentMgrComponent,
    StateMgrComponent,
    RentStateComponent,
    RtmtReceDeliComponent,
    RtmtReceDeliDComponent,
    DeliMgrComponent,
    SymtLtleComponent,
    SymtStleComponent,
    SamtStsaComponent,
    SamtStsaDComponent,
    SymtPeimComponent,
    DlvryComMgrComponent,
    PtmtPartsInoToursComponent,
    PtmtPartsInoToursDComponent,
    RepaMgrToursComponent,
    RepaMgrToursDComponent,
    PtmtPartsOutToursComponent,
    PicturePopupComponent,
    ShowPicturePopupComponent,
    MbmtMemberMgrNewComponent,

    RtmtWorkMgrComponent, 
    RtmtWorkMgrDComponent,
    RtmtWorkCancelPopupComponent, 
    RtmtWorkInPopupComponent, 
    RtmtWorkOutPopupComponent, 
    RtmtWorkMmPopupComponent, 
    RtmtWorkMaintPopupComponent,
    RtmtWorkMapPopupComponent,  
    RtmtWorkPayPopupComponent,
    RtmtWorkOutDelPopupComponent,

    RtmtWorkComMgrComponent,
    RtmtWorkComMgrDComponent,
    PtmtPartsMgrToursComponent,
    PtmtPartsMgrToursDComponent,
    RtmtReceDlvryDtPopupComponent,
    StatPastMgrComponent,
    HolidayComponent,
    RentStleComponent,
    PrintHistoryComponent,
    PtmtPartsStateToursComponent,
    PtmtPartsOutPopupToursComponent,

    SymtSmsMgrComponent,
    SymtSmsMmPopupComponent,
    cnfrmRntlPrintPopupComponent,
    StatRereMgrComponent,
    RtmtReceMonthlyStatusComponent,
    PermchnMgrComponent,
    PartOverallComponent,
    PtmtReprPayPopupComponent,
    PotSymtLogComponent,
    SymtLogPopupComponent,
    GrpMchnMgrComponent,
    GrpMchnMgrDComponent,
    PotMchnMasterPopupComponent,
    
  ],
  providers: [
    PotMypt0101001ResolveService,
    PotMypt0101002ResolveService,
    PotMypt0101003ResolveService,
    PotMypt0101005ResolveService,
    PotMypt0105001ResolveService,
    PotMypt0105002ResolveService,
    PotMypt0105003ResolveService,
    PotMypt0105004ResolveService,
    PotMypt0105005ResolveService,
    PotMypt0106001ResolveService,
    PotMypt0106002ResolveService,
    PotPtmt0204001ResolveService,
    PotPtmt0204002ResolveService,
    PotPtmt0204003ResolveService,
    PotPtmt0204004ResolveService,
    PotPtmt0204005ResolveService,
    PotPtmt0204006ResolveService,
    PotPtmt0207001ResolveService,
    PotPtmt0210002ResolveService,
    PotPtmt0209001ResolveService,
    PotPtmt0209002ResolveService,
    PotPtmt0209003ResolveService,
    PotPtmt0209004ResolveService,
    PotPtmt0209005ResolveService,
    PotPtmt0209006ResolveService,
    PotPtmt0210001ResolveService,
    PotPtmt0501001ResolveService,
    PotSymt0301001ResolveService,
    PotSymt0304001ResolveService,
    PotSymt0304003ResolveService,
    PotSymt0305001ResolveService,
    PotSymt0305002ResolveService,
    PotSymt0306001ResolveService,
    SymtMemberMgrResolveService,
    SymtMemberMgrDResolveService,
    RtmtTrngInfoDResolveService,
    RtmtTrngInfoResolveService,
    BussPartnerMgrResolveService,
    BussPartnerMgrDResolveService,
    PtmtPartsMgrResolveService,
    PtmtPartsMgrDResolveService,
    PtmtPartsInoResolveService,
    PtmtPartsStateResolveService,
    PtmtPartsOutResolveService,
    PtmtPartsInoDResolveService,
    RtmtNtcMgrResolveService,
    RtmtNtcMgrDResolveService,
    RepaMgrDResolveService,
    MchnMgrDResolveService,
    RtmtMkrMgrDResolveService,
    RtmtMkrMgrResolveService,
    RtmtArMgrResolveService,
    RtmtCardMgrResolveService,
    RtmtReceDResolveService,
    RtmtReceMgrResolveService,
    PtmtMchnCodeDResolveService,
    MchnMgrResolveService,
    MbmtMemberMgrResolveService,
    MbmtMemberMgrDResolveService,
    RtmtReceComMgrResolveService,
    RtmtReceComMgrDResolveService,

    RtmtReceOutPopupResolveService,
    RtmtReceOutDelPopupResolveService,
    RtmtReceCancelPopupResolveService,
    RtmtRecePayPopupResolveService,
    RtmtReceInPopupResolveService,
    PtmtPartsOutPopupResolveService,
    PtmtPartsInPopupResolveService,
    RtmtReceMapPopupResolveService,
    PotMemberPopupResolveService,
    RtmtReceMmPopupResolveService,
    RtmtReceMaintPopupResolveService,
    RtmtReceMgrServiceResolveService,
    ReceDeliResolveService,
    RtmtReceDeliDResolveService,
    RtmtReceInDelPopupResolveService,

    RentalStateResolveService,
    StatRemeMgrResolveService,
    StatrentMgrResolveService,
    StatStateMgrResolveService,
    StatRentStateResolveService,
    StatDeliMgrResolveService,
    StatDlvryComMgrResolveService,
    SymtReliStResolveService,
    SymtReliLtResolveService,
    SamtStsaResolveService,
    SamtStsaDResolveService,
    SymtPeimResolveService,
    PtmtPartsInoToursResolveService,
    PtmtPartsInoToursDResolveService,
    RepaMgrToursDResolveService,
    RepaMgrToursResolveService,
    PtmtPartsOutToursResolveService,
    PicturePopupResolveService,
    ShowPicturePopupResolveService,
    MbmtMemberMgrNewResolveService,
  
    RtmtWorkMgrResolveService,
    RtmtWorkDResolveService,
    RtmtWorkCancelPopupResolveService,
    RtmtWorkInPopupResolveService,
    RtmtWorkOutPopupResolveService,
    RtmtWorkMmPopupResolveService,
    RtmtWorkMaintPopupResolveService,
    RtmtWorkMapPopupResolveService,
    RtmtWorkPayPopupResolveService,
    RtmtWorkOutDelPopupResolveService,

    RtmtWorkComMgrResolveService,
    RtmtWorkComMgrDResolveService,
    PtmtPartsMgrToursResolveService,
    PtmtPartsMgrToursDResolveService,
    RtmtReceDlvryDtPopupResolveService,
    StatPastMgrResolveService,
    RepaMgrResolveService,
    HoliDayResolveService,
    RentStleResolveComponent,
    PrintHistoryResolveService,
    PtmtPartsStateToursResolveService,
    PtmtPartsOutPopupToursResolveService,

    SymtSmsMgrResolveService,
    SymtSmsMmPopupResolveService,
    cnfrmRntlPrintPopupResolveService,
    StatRereMgrResolveService,
    RtmtReceMonthlyStatusResolveService,
    PermchnMgrResolveService,
    PartOverallResolveService,
    PtmtReprPayPopupResolveService,
    SymtLogResolveService,
    SymtLogPopupResolveService,
    GrpMchnMgrDResolveService,
    GrpMchnMgrResolveService,
  ]
})
export class PotModule { }
