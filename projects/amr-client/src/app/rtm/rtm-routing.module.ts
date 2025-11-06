import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RtmComu0600002Component, RtmComu0600002ResolveService } from './comu/rtm-comu0600002/rtm-comu0600002.component';
import { RtmComu0600002DComponent } from './comu/rtm-comu0600002-d/rtm-comu0600002-d.component';

const routes: Routes = [
  { path: 'comu/rtm-comu0600002/d/:id', component: RtmComu0600002DComponent}, // detail 부분이 위로 가야함. 순서 중요!
  { path: 'comu/rtm-comu0600002', component: RtmComu0600002Component, resolve: {data: RtmComu0600002ResolveService}},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RtmRoutingModule { }
