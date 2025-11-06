import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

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
import { PotMypt0106002Component, PotMypt0106002ResolveService } from './mypt/sdbk/pot-mypt0106002/pot-mypt0106002.component';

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
import { PtmtMchnCodeDComponent, PtmtMchnCodeDResolveService } from './ptmt/mchn/ptmt-mchn-code-d/ptmt-mchn-code-d.component';
import { PtmtMchnCodeComponent } from './ptmt/mchn/ptmt-mchn-code/ptmt-mchn-code.component';
import { MbmtMemberMgrComponent, MbmtMemberMgrResolveService } from './rtmt/mbmt/mbmt-member-mgr/mbmt-member-mgr.component';
import { MbmtMemberMgrDComponent, MbmtMemberMgrDResolveService } from './rtmt/mbmt/mbmt-member-mgr-d/mbmt-member-mgr-d.component';
import { RtmtReceComMgrComponent, RtmtReceComMgrResolveService } from './rtmt/rece/rtmt-rece-com-mgr/rtmt-rece-com-mgr.component';
import { RtmtReceComMgrDComponent, RtmtReceComMgrDResolveService } from './rtmt/rece/rtmt-rece-com-mgr-d/rtmt-rece-com-mgr-d.component';
import { RtmtReceOutPopupComponent, RtmtReceOutPopupResolveService } from './rtmt/rece/rtmt-rece-out-popup/rtmt-rece-out-popup.component';
import { RtmtReceCancelPopupComponent, RtmtReceCancelPopupResolveService } from './rtmt/rece/rtmt-rece-cancel-popup/rtmt-rece-cancel-popup.component';
import { RtmtRecePayPopupComponent, RtmtRecePayPopupResolveService } from './rtmt/rece/rtmt-rece-pay-popup/rtmt-rece-pay-popup.component';
import { RtmtReceInPopupComponent, RtmtReceInPopupResolveService } from './rtmt/rece/rtmt-rece-in-popup/rtmt-rece-in-popup.component';
import { PtmtPartsOutComponent, PtmtPartsOutResolveService } from './ptmt/repa/ptmt-parts-out/ptmt-parts-out.component';
import { PtmtPartsInoComponent, PtmtPartsInoResolveService } from './ptmt/part/ptmt-parts-ino/ptmt-parts-ino.component';
import { PtmtPartsStateComponent, PtmtPartsStateResolveService } from './ptmt/part/ptmt-parts-state/ptmt-parts-state.component';
import { PtmtPartsOutPopupComponent, PtmtPartsOutPopupResolveService } from './ptmt/repa/ptmt-parts-out-popup/ptmt-parts-out-popup.component';
import { PtmtPartsInPopupComponent, PtmtPartsInPopupResolveService } from './ptmt/part/ptmt-parts-in-popup/ptmt-parts-in-popup.component';
import { RtmtReceMapPopupComponent, RtmtReceMapPopupResolveService } from './rtmt/rece/rtmt-rece-map-popup/rtmt-rece-map-popup.component';
import { PotMemberPopupComponent, PotMemberPopupResolveService } from './rtmt/mbmt/pot-member-popup/pot-member-popup.component';
import { RtmtReceMmPopupComponent, RtmtReceMmPopupResolveService } from './rtmt/rece/rtmt-rece-mm-popup/rtmt-rece-mm-popup.component';
import { RtmtReceMaintPopupComponent, RtmtReceMaintPopupResolveService } from './rtmt/rece/rtmt-rece-maint-popup/rtmt-rece-maint-popup.component';
import { RentalStateComponent, RentalStateResolveService } from './stat/rental-state/rental-state.component';
import { RtmtReceMgrServiceComponent, RtmtReceMgrServiceResolveService } from './rtmt/rece/rtmt-rece-mgr-service/rtmt-rece-mgr-service.component';
import { RemeMgrComponent, StatRemeMgrResolveService } from './stat/reme-mgr/reme-mgr.component';
import { RentMgrComponent, StatrentMgrResolveService } from './stat/rent/rent-mgr/rent-mgr.component';
import { StateMgrComponent, StatStateMgrResolveService } from './stat/state/state-mgr/state-mgr.component';
import { RentStateComponent, StatRentStateResolveService } from './stat/rent-state/rent-state.component';
import { ReceDeliResolveService, RtmtReceDeliComponent } from './rtmt/rece/rtmt-rece-deli/rtmt-rece-deli.component';
import { RtmtReceDeliDComponent, RtmtReceDeliDResolveService } from './rtmt/rece/rtmt-rece-deli-d/rtmt-rece-deli-d.component';
import { RtmtReceOutDelPopupComponent, RtmtReceOutDelPopupResolveService } from './rtmt/rece/rtmt-rece-out-popup-del/rtmt-rece-out-del-popup.component';
import { DeliMgrComponent, StatDeliMgrResolveService } from './stat/deli-mgr/deli-mgr.component';
import { RtmtReceInDelPopupComponent, RtmtReceInDelPopupResolveService } from './rtmt/rece/rtmt-rece-in-del-popup/rtmt-rece-in-del-popup.component';
import { SymtStleComponent, SymtReliStResolveService } from './symt/reli/symt-stle/symt-stle.component';
import { SymtLtleComponent, SymtReliLtResolveService } from './symt/reli/symt-ltle/symt-ltle.component';
import { SamtStsaComponent, SamtStsaResolveService } from './samt/stsa/samt-stsa/samt-stsa.component';
import { SamtStsaDComponent, SamtStsaDResolveService } from './samt/stsa/samt-stsa-d/samt-stsa-d.component';
import { SymtPeimComponent, SymtPeimResolveService } from './symt/reli/symt-peim/symt-peim.component';
import { PtmtPartsInoToursComponent, PtmtPartsInoToursResolveService } from './ptmt/part/ptmt-parts-ino-tours/ptmt-parts-ino-tours.component';
import { PtmtPartsInoToursDComponent, PtmtPartsInoToursDResolveService } from './ptmt/part/ptmt-parts-ino-tours-d/ptmt-parts-ino-tours-d.component';
import { RepaMgrToursComponent, RepaMgrToursResolveService } from './ptmt/repa/ptmt-repa-mgr-tours/ptmt-repa-mgr-tours/ptmt-repa-mgr-tours.component';
import { RepaMgrToursDComponent, RepaMgrToursDResolveService } from './ptmt/repa/ptmt-repa-mgr-tours/ptmt-repa-mgr-tours-d/ptmt-repa-mgr-tours-d.component';
import { PtmtPartsOutToursComponent, PtmtPartsOutToursResolveService } from './ptmt/repa/ptmt-parts-out-tours/ptmt-parts-out-tours.component';
import { PtmtPartsMgrToursComponent, PtmtPartsMgrToursResolveService } from './ptmt/part/ptmt-parts-mgr-tours/ptmt-parts-mgr-tours.component';
import { PtmtPartsMgrToursDComponent, PtmtPartsMgrToursDResolveService } from './ptmt/part/ptmt-parts-mgr-torus-d/ptmt-parts-mgr-tours-d.component';
import { MbmtMemberMgrNewComponent, MbmtMemberMgrNewResolveService } from './rtmt/mbmt/mbmt-member-mgr-new/mbmt-member-mgr-new.component';
import { RtmtWorkMgrComponent, RtmtWorkMgrResolveService } from './rtmt/work/rtmt-work-mgr/rtmt-work-mgr.component';
import { RtmtWorkCancelPopupComponent, RtmtWorkCancelPopupResolveService } from './rtmt/work/rtmt-work-cancel-popup/rtmt-work-cancel-popup.component';
import { RtmtWorkInPopupComponent, RtmtWorkInPopupResolveService } from './rtmt/work/rtmt-work-in-popup/rtmt-work-in-popup.component';
import { RtmtWorkOutPopupComponent, RtmtWorkOutPopupResolveService } from './rtmt/work/rtmt-work-out-popup/rtmt-work-out-popup.component';
import { RtmtWorkPayPopupComponent, RtmtWorkPayPopupResolveService } from './rtmt/work/rtmt-work-pay-popup/rtmt-work-pay-popup.component';
import { RtmtWorkMmPopupComponent, RtmtWorkMmPopupResolveService } from './rtmt/work/rtmt-work-mm-popup/rtmt-work-mm-popup.component';
import { RtmtWorkMaintPopupComponent, RtmtWorkMaintPopupResolveService } from './rtmt/work/rtmt-work-maint-popup/rtmt-work-maint-popup.component';
import { RtmtWorkMapPopupComponent, RtmtWorkMapPopupResolveService } from './rtmt/work/rtmt-work-map-popup/rtmt-rece-map-popup.component';
import { RtmtWorkMgrDComponent, RtmtWorkDResolveService } from './rtmt/work/rtmt-work-mgr-d/rtmt-work-mgr-d.component';
import { RtmtWorkComMgrComponent, RtmtWorkComMgrResolveService} from './rtmt/work/rtmt-work-com-mgr/rtmt-work-com-mgr.component';
import { RtmtWorkComMgrDComponent, RtmtWorkComMgrDResolveService } from './rtmt/work/rtmt-work-com-mgr-d/rtmt-work-com-mgr-d.component';
import { RtmtReceDlvryDtPopupComponent, RtmtReceDlvryDtPopupResolveService } from './rtmt/rece/rtmt-rece-dlvryDt-popup/rtmt-rece-dlvryDt-popup.component';
import { StatPastMgrComponent ,StatPastMgrResolveService } from './stat/past-mgr/past-mgr.component';

import { data } from 'jquery';
import { DlvryComMgrComponent, StatDlvryComMgrResolveService } from './stat/dlvry-com-mgr/dlvry-com-mgr.component';
import { RtmtArMgrComponent, RtmtArMgrResolveService } from './rtmt/ar/rtmt-ar-mgr/rtmt-ar-mgr.component';
import { HolidayComponent, HoliDayResolveService } from './symt/hoilday/holiday/holiday.component';
import { RentStleComponent, RentStleResolveComponent } from './symt/reli/rent-stle/rent-stle.component';
import { PrintHistoryComponent, PrintHistoryResolveService } from './stat/print-history/print-history/print-history.component';
import { RtmtCardMgrComponent, RtmtCardMgrResolveService } from './rtmt/card/rtmt-ar-mgr/rtmt-card-mgr.component';
import { PtmtPartsStateToursComponent, PtmtPartsStateToursResolveService } from './ptmt/part/ptmt-parts-state-tours/ptmt-parts-state-tours.component';
import { SymtSmsMgrComponent, SymtSmsMgrResolveService } from './symt/sms/symt-sms-mgr/symt-sms-mgr.component';
import { SymtSmsMmPopupComponent, SymtSmsMmPopupResolveService } from './symt/sms/symt-sms-mm-popup/symt-sms-mm-popup.component';
import { StatRereMgrComponent, StatRereMgrResolveService } from './stat/rere-mgr/rere-mgr.component';
import { RtmtReceMonthlyStatusComponent, RtmtReceMonthlyStatusResolveService } from './rtmt/rece/rtmt-rece-monthly-status/rtmt-rece-monthly-status.component';
import { PermchnMgrComponent, PermchnMgrResolveService } from './stat/permchn-mgr/permchn-mgr/permchn-mgr.component';
import { PartOverallComponent, PartOverallResolveService } from './ptmt/part/part-overall/part-overall.component';
import { PotSymtLogComponent, SymtLogResolveService } from './symt/log/log.component';
import { SymtLogPopupComponent } from './symt/log/symt-log-popup/symt-log-popup.component';
import { GrpMchnMgrDComponent, GrpMchnMgrDResolveService } from './ptmt/mchn/grp-mchn-mgr-d/grp-mchn-mgr-d.component';
import { GrpMchnMgrComponent, GrpMchnMgrResolveService } from './ptmt/mchn/grp-mchn-mgr/grp-mchn-mgr.component';





const routes: Routes = [

  { path: 'mypt/mypage/pot-mypt0101001', component: PotMypt0101001Component, resolve: { data: PotMypt0101001ResolveService } },
  { path: 'mypt/mypage/pot-mypt0101002', component: PotMypt0101002Component, resolve: { data: PotMypt0101002ResolveService } },
  { path: 'mypt/mypage/pot-mypt0101003', component: PotMypt0101003Component, resolve: { data: PotMypt0101003ResolveService } },
  { path: 'mypt/mypage/pot-mypt0101004', component: PotMypt0101004Component },
  { path: 'mypt/mypage/pot-mypt0101005', component: PotMypt0101005Component, resolve: { data: PotMypt0101005ResolveService } },

  { path: 'mypt/cmmn/pot-mypt0105001', component: PotMypt0105001Component, resolve: { data: PotMypt0105001ResolveService } },
  { path: 'mypt/cmmn/pot-mypt0105002', component: PotMypt0105002Component, resolve: { data: PotMypt0105002ResolveService } },
  { path: 'mypt/cmmn/pot-mypt0105003', component: PotMypt0105003Component, resolve: { data: PotMypt0105003ResolveService } },
  { path: 'mypt/cmmn/pot-mypt0105004', component: PotMypt0105004Component, resolve: { data: PotMypt0105004ResolveService } },
  { path: 'mypt/cmmn/pot-mypt0105005', component: PotMypt0105005Component, resolve: { data: PotMypt0105005ResolveService } },

  { path: 'mypt/sdbk/pot-mypt0106001', component: PotMypt0106001Component, resolve: { data: PotMypt0106001ResolveService } },
  { path: 'mypt/sdbk/pot-mypt0106002', component: PotMypt0106002Component, resolve: { data: PotMypt0106002ResolveService } },
  { path: 'mypt/sdbk/pot-mypt0106003', component: PotMypt0106003Component },


  { path: 'ptmt/auth/pot-ptmt0204001', component: PotPtmt0204001Component, resolve: { data: PotPtmt0204001ResolveService } },
  { path: 'ptmt/auth/pot-ptmt0204002', component: PotPtmt0204002Component, resolve: { data: PotPtmt0204002ResolveService } },
  { path: 'ptmt/auth/pot-ptmt0204003', component: PotPtmt0204003Component, resolve: { data: PotPtmt0204003ResolveService } },
  { path: 'ptmt/auth/pot-ptmt0204004', component: PotPtmt0204004Component, resolve: { data: PotPtmt0204004ResolveService } },
  { path: 'ptmt/auth/pot-ptmt0204005', component: PotPtmt0204005Component, resolve: { data: PotPtmt0204005ResolveService } },
  { path: 'ptmt/auth/pot-ptmt0204006', component: PotPtmt0204006Component, resolve: { data: PotPtmt0204006ResolveService } },
  { path: 'ptmt/auth/pot-ptmt0204007', component: PotPtmt0204007Component },

  { path: 'ptmt/cmmn/pot-ptmt0209001', component: PotPtmt0209001Component, resolve: { data: PotPtmt0209001ResolveService } },
  { path: 'ptmt/cmmn/pot-ptmt0209002/d/:id', component: PotPtmt0209002DComponent },
  { path: 'ptmt/cmmn/pot-ptmt0209002', component: PotPtmt0209002Component, resolve: { data: PotPtmt0209002ResolveService } },
  { path: 'ptmt/cmmn/pot-ptmt0209003', component: PotPtmt0209003Component, resolve: { data: PotPtmt0209003ResolveService } },
  { path: 'ptmt/cmmn/pot-ptmt0209004', component: PotPtmt0209004Component, resolve: { data: PotPtmt0209004ResolveService } },
  { path: 'ptmt/cmmn/pot-ptmt0209005', component: PotPtmt0209005Component, resolve: { data: PotPtmt0209005ResolveService } },
  { path: 'ptmt/cmmn/pot-ptmt0209006', component: PotPtmt0209006Component, resolve: { data: PotPtmt0209006ResolveService } },

  { path: 'ptmt/crpt/pot-ptmt0501001', component: PotPtmt0501001Component, resolve: { data: PotPtmt0501001ResolveService } },

  { path: 'symt/mbmt/symt-member-mgr-d/d/:id', component: SymtMemberMgrDComponent, resolve: { data: SymtMemberMgrDResolveService } },
  { path: 'symt/mbmt/symt-member-mgr', component: SymtMemberMgrComponent, resolve: { data: SymtMemberMgrResolveService } },
  { path: 'symt/gsn/pot-symt0301001', component: PotSymt0301001Component, resolve: { data: PotSymt0301001ResolveService } },
  { path: 'symt/emlsms/pot-symt0304001', component: PotSymt0304001Component, resolve: { data: PotSymt0304001ResolveService } },
  { path: 'symt/emlsms/pot-symt0304003', component: PotSymt0304003Component, resolve: { data: PotSymt0304003ResolveService } },
  { path: 'symt/msglbl/pot-symt0305001', component: PotSymt0305001Component, resolve: { data: PotSymt0305001ResolveService } },
  { path: 'symt/msglbl/pot-symt0305002', component: PotSymt0305002Component, resolve: { data: PotSymt0305002ResolveService } },
  { path: 'symt/prmt/pot-symt0306001', component: PotSymt0306001Component, resolve: { data: PotSymt0306001ResolveService } },
  { path: 'symt/reli/symt-stle', component: SymtStleComponent, resolve: { data: SymtReliStResolveService } },
  { path: 'symt/reli/symt-ltle', component: SymtLtleComponent, resolve: { data: SymtReliLtResolveService } },
  { path: 'symt/reli/symt-pei', component: SymtPeimComponent, resolve: { data: SymtPeimResolveService } },


  { path: 'ptmt/cd/pot-ptmt0207001', component: PotPtmt0207001Component, resolve: { data: PotPtmt0207001ResolveService } },

  { path: 'ptmt/sdbk/pot-ptmt0210001', component: PotPtmt0210001Component, resolve: { data: PotPtmt0210001ResolveService } },
  { path: 'ptmt/sdbk/pot-ptmt0210002', component: PotPtmt0210002Component, resolve: { data: PotPtmt0210002ResolveService } },


  { path: 'ptmt/part/ptmt-parts-mgr-d/d/:id', component: PtmtPartsMgrDComponent, resolve: { data: PtmtPartsMgrDResolveService } },
  { path: 'ptmt/part/ptmt-parts-mgr', component: PtmtPartsMgrComponent, resolve: { data: PtmtPartsMgrResolveService } },
  { path: 'ptmt/part/ptmt-parts-ino-d/d/:id', component: PtmtPartsInoDComponent, resolve: { data: PtmtPartsInoDResolveService } },
  { path: 'ptmt/part/ptmt-parts-ino', component: PtmtPartsInoComponent, resolve: { data: PtmtPartsInoResolveService } },
  { path: 'ptmt/part/ptmt-parts-state', component: PtmtPartsStateComponent, resolve: { data: PtmtPartsStateResolveService } },
  { path: 'ptmt/part/ptmt-parts-state-tours', component: PtmtPartsStateToursComponent, resolve: { data: PtmtPartsStateToursResolveService } },
  { path: 'ptmt/part/ptmt-parts-out', component: PtmtPartsOutComponent, resolve: { data: PtmtPartsOutResolveService } },
  { path: 'ptmt/part/ptmt-parts-out-tours', component: PtmtPartsOutToursComponent, resolve: { data: PtmtPartsOutToursResolveService } },

  { path: 'ptmt/part/ptmt-parts-ino-tours-d/d/:id', component: PtmtPartsInoToursDComponent, resolve: { data: PtmtPartsInoToursDResolveService } },
  { path: 'ptmt/part/ptmt-parts-ino-tours', component: PtmtPartsInoToursComponent, resolve: { data: PtmtPartsInoToursResolveService } },
  
  
  { path: 'ptmt/part/ptmt-parts-mgr-tours-d/d/:id', component: PtmtPartsMgrToursDComponent, resolve: { data: PtmtPartsMgrToursDResolveService } },
  { path: 'ptmt/part/ptmt-parts-mgr-tours', component: PtmtPartsMgrToursComponent, resolve: { data: PtmtPartsMgrToursResolveService } },


  { path: 'rtmt/trng/rtmt-trng-info-d/d/:id', component: RtmtTrngInfoDComponent, resolve: { data: RtmtTrngInfoDResolveService } }, // detail 부분이 위로 가야함. 순서 중요!
  { path: 'rtmt/trng/rtmt-trng-info', component: RtmtTrngInfoComponent, resolve: { data: RtmtTrngInfoResolveService } },

  { path: 'prtmt/bupa/buss-partner-mgr-d/d/:id', component: BussPartnerMgrDComponent, resolve: { data: BussPartnerMgrDResolveService } },
  { path: 'prtmt/bupa/buss-partner-mgr', component: BussPartnerMgrComponent, resolve: { data: BussPartnerMgrResolveService } },

  // { path: 'rtmt/trng/rtmt-trng-info/d/:id', component: RtmtTrngInfoDComponent, resolve: { data: RtmtTrngInfoDResolveService } }, // detail 부분이 위로 가야함. 순서 중요!
  { path: 'rtmt/trng/rtmt-trng-info-d/d/:id', component: RtmtTrngInfoDComponent, resolve: { data: RtmtTrngInfoDResolveService } }, // detail 부분이 위로 가야함. 순서 중요!
  { path: 'rtmt/trng/rtmt-trng-info', component: RtmtTrngInfoComponent, resolve: { data: RtmtTrngInfoResolveService } },

  { path: 'rtmt/comu/rtmt-ntc-mgr-d/d/:id', component: RtmtNtcMgrDComponent, resolve: { data: RtmtNtcMgrDResolveService } }, // detail 부분이 위로 가야함. 순서 중요!
  { path: 'rtmt/comu/rtmt-ntc-mgr', component: RtmtNtcMgrComponent, resolve: { data: RtmtNtcMgrResolveService } },

  { path: 'ptmt/repa/ptmt-repa-mgr-d/d/:id', component: RepaMgrDComponent, resolve: { data: RepaMgrDResolveService } },
  { path: 'ptmt/repa/ptmt-repa-mgr', component: RepaMgrComponent, resolve: { data: RepaMgrResolveService } },
  { path: 'ptmt/repa/ptmt-repa-mgr-tours-d/d/:id', component: RepaMgrToursDComponent, resolve: { data: RepaMgrToursDResolveService } },
  { path: 'ptmt/repa/ptmt-repa-mgr-tours', component: RepaMgrToursComponent, resolve: { data: RepaMgrToursResolveService } },

  { path: 'ptmt/mchn/ptmt-mchn-mgr-d/d/:id', component: MchnMgrDComponent, resolve: { data: MchnMgrDResolveService } },
  { path: 'ptmt/mchn/ptmt-mchn-mgr', component: MchnMgrComponent, resolve: { data: MchnMgrResolveService } },
  { path: 'rtmt/mkr/rtmt-mkr-mgr-d/d/:id', component: RtmtMkrMgrDComponent, resolve: { data: RtmtMkrMgrDResolveService } },
  { path: 'rtmt/mkr/rtmt-mkr-mgr', component: RtmtMkrMgrComponent, resolve: { data: RtmtMkrMgrResolveService } },
  { path: 'rtmt/ar/rtmt-ar-mgr', component: RtmtArMgrComponent, resolve: { data: RtmtArMgrResolveService } },
  { path: 'rtmt/card/rtmt-card-mgr', component: RtmtCardMgrComponent, resolve: { data: RtmtCardMgrResolveService } },
  { path: 'rtmt/rece/rtmt-rece-mgr-d/d/:id', component: RtmtReceMgrDComponent, resolve: { data: RtmtReceDResolveService } },
  { path: 'rtmt/rece/rtmt-rece-mgr/d/:id', component: RtmtReceMgrComponent, resolve: { data: RtmtReceMgrResolveService } },
  { path: 'ptmt/mchn/ptmt-mchn-code-d/d/:id', component: PtmtMchnCodeDComponent, resolve: { data: PtmtMchnCodeDResolveService } }, // detail 부분이 위로 가야함. 순서 중요!
  { path: 'ptmt/mchn/ptmt-mchn-code', component: PtmtMchnCodeComponent },

  { path: 'rtmt/mbmt/symt-member-mgr-d/d/:id', component: MbmtMemberMgrDComponent, resolve: { data: MbmtMemberMgrDResolveService } },
  { path: 'rtmt/mbmt/symt-member-mgr-new', component: MbmtMemberMgrNewComponent, resolve: { data: MbmtMemberMgrNewResolveService } },
  { path: 'rtmt/mbmt/symt-member-mgr', component: MbmtMemberMgrComponent, resolve: { data: MbmtMemberMgrResolveService } },

  { path: 'rtmt/rece/rtmt-rece-com-mgr-d/d/:id', component: RtmtReceComMgrDComponent, resolve: { data: RtmtReceComMgrDResolveService } },
  { path: 'rtmt/rece/rtmt-rece-com-mgr', component: RtmtReceComMgrComponent, resolve: { data: RtmtReceComMgrResolveService } },
  { path: 'rtmt/rece/rtmt-rece-deli', component: RtmtReceDeliComponent, resolve: { data: ReceDeliResolveService } },
  { path: 'rtmt/rece/rtmt-rece-deli-d/d/:id', component: RtmtReceDeliDComponent, resolve: { data: RtmtReceDeliDResolveService } },
  // popup
  { path: 'rtmt-rece-out-popup', component: RtmtReceOutPopupComponent, resolve: { data: RtmtReceOutPopupResolveService } },
  { path: 'rtmt-rece-out-del-popup', component: RtmtReceOutDelPopupComponent, resolve: { data: RtmtReceOutDelPopupResolveService } },
  { path: 'rtmt-rece-cancel-popup', component: RtmtReceCancelPopupComponent, resolve: { data: RtmtReceCancelPopupResolveService } },
  { path: 'rtmt-rece-pay-popup', component: RtmtRecePayPopupComponent, resolve: { data: RtmtRecePayPopupResolveService } },
  { path: 'rtmt-rece-in-popup', component: RtmtReceInPopupComponent, resolve: { data: RtmtReceInPopupResolveService } },
  { path: 'rtmt-rece-in-del-popup', component: RtmtReceInDelPopupComponent, resolve: { data: RtmtReceInDelPopupResolveService } },
  { path: 'rtmt-rece-map-popup', component: RtmtReceMapPopupComponent, resolve: { data: RtmtReceMapPopupResolveService } },
  { path: 'rtmt-rece-mm-popup', component: RtmtReceMmPopupComponent, resolve: { data: RtmtReceMmPopupResolveService } },
  { path: 'rtmt-rece-maint-popup', component: RtmtReceMaintPopupComponent, resolve: { data: RtmtReceMaintPopupResolveService } },
  { path: 'rtmt-rece-dlvryDt-popup', component: RtmtReceDlvryDtPopupComponent, resolve: { data: RtmtReceDlvryDtPopupResolveService} },

  { path: 'rtmt/work/rtmt-work-com-mgr-d/d/:id', component: RtmtWorkComMgrDComponent, resolve: { data: RtmtWorkComMgrDResolveService } },
  { path: 'rtmt/work/rtmt-work-com-mgr', component: RtmtWorkComMgrComponent, resolve: { data: RtmtWorkComMgrResolveService } },
  { path: 'rtmt/work/rtmt-work-mgr-d/d/:id', component: RtmtWorkMgrDComponent, resolve: { data: RtmtWorkDResolveService } },
  { path: 'rtmt/work/rtmt-work-mgr/d/:id', component: RtmtWorkMgrComponent, resolve: { data: RtmtWorkMgrResolveService } },

  //popup
  { path: 'rtmt-work-out-popup', component: RtmtWorkOutPopupComponent, resolve: { data: RtmtWorkOutPopupResolveService } },
  // { path: 'rtmt-work-out-del-popup', component: RtmtReceOutDelPopupComponent, resolve: { data: RtmtReceOutDelPopupResolveService } },
  { path: 'rtmt-work-cancel-popup', component: RtmtWorkCancelPopupComponent, resolve: { data: RtmtWorkCancelPopupResolveService } },
  { path: 'rtmt-work-pay-popup', component: RtmtWorkPayPopupComponent, resolve: { data: RtmtWorkPayPopupResolveService } },
  { path: 'rtmt-work-in-popup', component: RtmtWorkInPopupComponent, resolve: { data: RtmtWorkInPopupResolveService } },
  // { path: 'rtmt-work-in-del-popup', component: RtmtReceInDelPopupComponent, resolve: { data: RtmtReceInDelPopupResolveService } },
  { path: 'rtmt-work-map-popup', component: RtmtWorkMapPopupComponent, resolve: { data: RtmtWorkMapPopupResolveService } },
  { path: 'rtmt-work-mm-popup', component: RtmtWorkMmPopupComponent, resolve: { data: RtmtWorkMmPopupResolveService } },
  { path: 'rtmt-work-maint-popup', component: RtmtWorkMaintPopupComponent, resolve: { data: RtmtWorkMaintPopupResolveService } },

  // stat
  { path: 'stat/rental-state', component: RentalStateComponent, resolve: { data: RentalStateResolveService } },

  { path: 'ptmt-parts-out-popup', component: PtmtPartsOutPopupComponent, resolve: { data: PtmtPartsOutPopupResolveService } },
  { path: 'ptmt-parts-in-popup', component: PtmtPartsInPopupComponent, resolve: { data: PtmtPartsInPopupResolveService } },

  { path: 'pot-member-popup', component: PotMemberPopupComponent, resolve: { data: PotMemberPopupResolveService } },

  { path: 'rtmt/rece/rtmt-rece-mgr-service', component: RtmtReceMgrServiceComponent, resolve: { data: RtmtReceMgrServiceResolveService } },
  { path: 'stat/reme/reme-mgr', component: RemeMgrComponent, resolve: { data: StatRemeMgrResolveService } },
  { path: 'stat/rent/rent-mgr', component: RentMgrComponent, resolve: { data: StatrentMgrResolveService } },
  { path: 'stat/state/state-mgr', component: StateMgrComponent, resolve: { data: StatStateMgrResolveService } },
  { path: 'stat/rent-state', component: RentStateComponent, resolve: { data: StatRentStateResolveService } },
  { path: 'stat/deli-mgr', component: DeliMgrComponent, resolve: { data: StatDeliMgrResolveService } },
  { path: 'samt/stsa/stas-info-d/d/:id', component: SamtStsaDComponent, resolve: { data: SamtStsaDResolveService } },
  { path: 'samt/stsa/stsa-info', component: SamtStsaComponent, resolve: { data: SamtStsaResolveService } },
  { path: 'stat/dlvry-com-mgr', component: DlvryComMgrComponent, resolve: { data: StatDlvryComMgrResolveService } },
  { path: 'stat/past-mgr', component: StatPastMgrComponent, resolve: { data : StatPastMgrResolveService } },
  { path: 'symt/holi/hoilday', component: HolidayComponent, resolve: { data : HoliDayResolveService } },
  { path: 'symt/reli/rent-stle', component: RentStleComponent, resolve: { data: RentStleResolveComponent } },
  { path: 'symt/sms/symt-sms-mgr', component: SymtSmsMgrComponent, resolve: { data: SymtSmsMgrResolveService } },
  { path: 'symt-sms-mm-popup', component: SymtSmsMmPopupComponent, resolve: { data: SymtSmsMmPopupResolveService } },
  { path: 'stat/print-history', component: PrintHistoryComponent, resolve: { data : PrintHistoryResolveService } },
  { path: 'stat/rere-mgr', component: StatRereMgrComponent, resolve: { data : StatRereMgrResolveService } },
  { path: 'rtmt/rece/rtmt-monthly-mgr', component: RtmtReceMonthlyStatusComponent, resolve: { data : RtmtReceMonthlyStatusResolveService } },
  { path: 'stat/per-mchn-mgr', component: PermchnMgrComponent, resolve: { data : PermchnMgrResolveService } },
  { path: 'ptmt/part/part-overall', component: PartOverallComponent, resolve: { data : PartOverallResolveService } },
  { path: 'symt/log', component: PotSymtLogComponent, resolve: { data : SymtLogResolveService } },
  { path: 'symt/log', component: SymtLogPopupComponent, resolve: { data : SymtLogResolveService } },
  { path: 'ptmt/mchn/grp-mchn-mgr-d', component: GrpMchnMgrDComponent, resolve:{ data : GrpMchnMgrDResolveService } },
  { path: 'ptmt/mchn/grp-mchn-mgr', component: GrpMchnMgrComponent, resolve:{ data : GrpMchnMgrResolveService }  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PotRoutingModule { }
