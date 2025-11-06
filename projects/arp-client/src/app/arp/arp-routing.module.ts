import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './about/about.component';
import { ApplyDComponent, ApplyDResolveService } from './apply-d/apply-d.component';
import { ApplyGroupComponent, ApplyGroupResolveService } from './apply-group/apply-group.component';
import { ApplyListComponent, ApplyListResolveService } from './apply-list/apply-list.component';
import { ApplyComponent, ApplyResolveService } from './apply/apply.component';
import { CostComponent } from './cost/cost.component';
import { EduListComponent } from './edu-list/edu-list.component';
import { EducationDComponent, EducationDResolveService } from './education-d/education-d.component';
import { EducationComponent } from './education/education.component';
import { MemberEduListComponent, MemberEduListResolveService } from './member-edu-list/member-edu-list.component';
import { MemberMchnListComponent, MemberMchnListResolveService } from './member-mchn-list/member-mchn-list.component';
import { MemberModComponent, MemberModResolveService } from './member-mod/member-mod.component';
import { MyPageComponent } from './mypage/mypage.component';
import { NoticeComponent } from './notice/notice.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { ReqMemberModComponent, ReqMemberModResolveService } from './req-member-mod/req-member-mod.component';
import { ReqMemberRegComponent, ReqMemberRegResolveService } from './req-member-reg/req-member-reg.component';
import { StepComponent } from './step/step.component';
import { TermsComponent } from './terms/terms.component';
import { VerifyPwComponent } from './verify-pw/verify-pw.component';
import { DlvryInComponent, DlvryInResolveService } from './dlvry-in/dlvry-in.component';
import { NoticeDResolveService, NoticenDComponent } from './notice-d/notice-d.component';
import { DlvryOutComponent, DlvryOutResolveService } from './dlvry-out/dlvry-out.component';
import { DlvryOutDComponent, DlvryOutDResolveService } from './dlvry-out-d/dlvry-out-d.component';
import { DlvryInDComponent, DlvryInDResolveService } from './dlvry-in-d/dlvry-in-d.component';
import { DlvryOutMapDComponent, DlvryOutMapDResolveService } from './dlvry-out-map-d/dlvry-out-map-d.component';
import { DlvryInMapDComponent, DlvryInMapDResolveService } from './dlvry-in-map-d/dlvry-in-map-d.component';
import { SitemapComponent } from './sitemap/sitemap.component';
import { ReceDComponent, ReceDResolveService } from './rece-d/rece-d.component';
import { data } from 'jquery';

const routes: Routes = [
  { path: 'req-member-reg', component: ReqMemberRegComponent, resolve: { data: ReqMemberRegResolveService } },
  { path: 'req-member-mod', component: ReqMemberModComponent, resolve: { data: ReqMemberModResolveService } },
  { path: 'member-mod', component: MemberModComponent, resolve: { data: MemberModResolveService } },
  { path: 'member-edu-list', component: MemberEduListComponent, resolve: { data: MemberEduListResolveService } },
  { path: 'member-mchn-list', component: MemberMchnListComponent, resolve: { data: MemberMchnListResolveService } },
  { path: 'mypage', component: MyPageComponent },
  { path: 'verify-pw', component: VerifyPwComponent },
  { path: 'edu-list', component: EduListComponent },
  { path: 'about', component: AboutComponent },
  { path: 'terms', component: TermsComponent },
  { path: 'privacy', component: PrivacyComponent },
  { path: 'step', component: StepComponent },
  { path: 'cost', component: CostComponent },
  { path: 'notice/d/:id', component: NoticenDComponent, resolve: { data: NoticeDResolveService } },
  { path: 'notice', component: NoticeComponent },
  { path: 'education/d/:id', component: EducationDComponent, resolve: { data: EducationDResolveService } },
  { path: 'education', component: EducationComponent },
  { path: 'apply/:id', component: ApplyComponent, resolve: { data: ApplyResolveService } },
  { path: 'apply/d/:id', component: ApplyDComponent, resolve: { data: ApplyDResolveService } },
  { path: 'apply/group/:amdNm/:workNm/:rentlOffCd', component: ApplyGroupComponent, resolve: { data: ApplyGroupResolveService } },
  { path: 'apply/list/:amdNm/:workNm/:rentlOffCd/:mchnGrpNm', component: ApplyListComponent, resolve: { data: ApplyListResolveService } },
  { path: 'dlvry-out/d/:id', component: DlvryOutDComponent, resolve: { data: DlvryOutDResolveService } },
  { path: 'dlvry-out', component: DlvryOutComponent, resolve: { data: DlvryOutResolveService } },
  { path: 'dlvry-out-map-d/d/:id', component: DlvryOutMapDComponent, resolve: { data: DlvryOutMapDResolveService } },
  { path: 'dlvry-in/d/:id', component: DlvryInDComponent, resolve: { data: DlvryInDResolveService } },
  { path: 'dlvry-in', component: DlvryInComponent, resolve: { data: DlvryInResolveService } },
  { path: 'dlvry-in-map-d/:id', component: DlvryInMapDComponent, resolve: { data: DlvryInMapDResolveService } },
  { path: 'sitemap', component: SitemapComponent},
  { path: 'rece/d/:id', component: ReceDComponent, resolve: { data: ReceDResolveService}},
  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ArpRoutingModule { }
