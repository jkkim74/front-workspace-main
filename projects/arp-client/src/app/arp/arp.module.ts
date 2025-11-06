import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CmmLibModule } from 'cmm-lib';
import { AboutComponent } from './about/about.component';
import { ApplyDComponent, ApplyDResolveService } from './apply-d/apply-d.component';
import { ApplyGroupComponent, ApplyGroupResolveService } from './apply-group/apply-group.component';
import { ApplyListComponent, ApplyListResolveService } from './apply-list/apply-list.component';
import { ApplyComponent, ApplyResolveService } from './apply/apply.component';
import { ArpRoutingModule } from './arp-routing.module';
import { CostComponent } from './cost/cost.component';
import { EduListComponent } from './edu-list/edu-list.component';
import { EducationDComponent, EducationDResolveService } from './education-d/education-d.component';
import { EducationComponent } from './education/education.component';
import { MemberEduListComponent, MemberEduListResolveService } from './member-edu-list/member-edu-list.component';
import { MemberMchnListComponent, MemberMchnListResolveService } from './member-mchn-list/member-mchn-list.component';
import { MemberModComponent, MemberModResolveService } from './member-mod/member-mod.component';
import { MyPageComponent } from './mypage/mypage.component';
import { NoticeComponent } from './notice/notice.component';
import { ReqMemberModComponent, ReqMemberModResolveService } from './req-member-mod/req-member-mod.component';
import { ReqMemberRegComponent, ReqMemberRegResolveService } from './req-member-reg/req-member-reg.component';
import { StepComponent } from './step/step.component';
import { TermsComponent } from './terms/terms.component';
import { VerifyPwComponent } from './verify-pw/verify-pw.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { DlvryInComponent, DlvryInResolveService } from './dlvry-in/dlvry-in.component';
import { DlvryOutComponent, DlvryOutResolveService } from './dlvry-out/dlvry-out.component';
import { NoticeDResolveService, NoticenDComponent } from './notice-d/notice-d.component';
import { DlvryOutDComponent, DlvryOutDResolveService } from './dlvry-out-d/dlvry-out-d.component';
import { DlvryInDComponent, DlvryInDResolveService } from './dlvry-in-d/dlvry-in-d.component';
import { DlvryOutMapDComponent, DlvryOutMapDResolveService } from './dlvry-out-map-d/dlvry-out-map-d.component';
import { DlvryInMapDComponent, DlvryInMapDResolveService } from './dlvry-in-map-d/dlvry-in-map-d.component';
import { MchnDtlPopupComponent, MchnDtlPopupResolveService } from './mchn-dtl-popup/mchn-dtl-popup.component';
import { SitemapComponent } from './sitemap/sitemap.component';
import { ReceDComponent, ReceDResolveService }from './rece-d/rece-d.component';

@NgModule({
  declarations: [
    ReqMemberRegComponent,
    ReqMemberModComponent,
    MemberModComponent,
    EduListComponent,
    AboutComponent,
    StepComponent,
    CostComponent,
    ApplyComponent,
    ApplyGroupComponent,
    ApplyListComponent,
    EducationComponent,
    NoticeComponent,
    MyPageComponent,
    VerifyPwComponent,
    MemberEduListComponent,
    MemberMchnListComponent,
    EducationDComponent,
    NoticenDComponent,
    ApplyDComponent,
    TermsComponent,
    DlvryOutDComponent,
    DlvryOutComponent,
    DlvryInDComponent,
    DlvryInComponent,
    PrivacyComponent,
    DlvryOutMapDComponent,
    DlvryInMapDComponent,
    MchnDtlPopupComponent,
    SitemapComponent,
    ReceDComponent,
  ],
  imports: [
    CommonModule,
    CmmLibModule,
    ArpRoutingModule,
    FullCalendarModule
  ]
  ,providers: [
    ReqMemberRegResolveService,
    ReqMemberModResolveService,
    MemberModResolveService,
    MemberEduListResolveService,
    MemberMchnListResolveService,
    EducationDResolveService,
    NoticeDResolveService,
    ApplyResolveService,
    ApplyGroupResolveService,
    ApplyListResolveService,
    ApplyDResolveService,
    DlvryOutDResolveService,
    DlvryOutResolveService,
    DlvryInDResolveService,
    DlvryInResolveService,
    DlvryOutMapDResolveService,
    DlvryInMapDResolveService,
    MchnDtlPopupResolveService,
    ReceDResolveService,
  ]
})
export class ArpModule { }
