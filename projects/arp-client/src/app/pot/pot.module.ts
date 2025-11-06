import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComModule } from '../com/com.module';
import { PotRoutingModule } from './pot-routing.module';

@NgModule({
  imports: [
    CommonModule,
    ComModule,
    PotRoutingModule
  ],
  declarations: [

  ],
  providers: [
  ]
})
export class PotModule { }
