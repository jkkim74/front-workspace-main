import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RtmRoutingModule } from './rtm-routing.module';
import { ComModule } from 'comModule';
import { RtmComu0600002Component, RtmComu0600002ResolveService } from './comu/rtm-comu0600002/rtm-comu0600002.component';
import { RtmComu0600002DComponent } from './comu/rtm-comu0600002-d/rtm-comu0600002-d.component';

@NgModule({
  declarations: [
    RtmComu0600002Component,
    RtmComu0600002DComponent
  ],
  providers: [
    RtmComu0600002ResolveService,
  ],
  imports: [
    CommonModule,
    ComModule,
    RtmRoutingModule
  ]
})
export class RtmModule { }
