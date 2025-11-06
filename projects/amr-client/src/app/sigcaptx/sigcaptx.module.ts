import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { ClearSignature } from './clearsig';
import { DisplaySigDetails } from './displaysig';
import { LicenceInfo } from './licinfo';
import { SetSigText } from './setsigtext';
import { ShowSigText } from './chkshowsigtext';
import { SigCapture } from './capture';
import { VerifySig } from './verify';


@NgModule({
    imports: [
      CommonModule
    ],
    declarations: [
      ClearSignature,
      DisplaySigDetails,
      LicenceInfo,
      SetSigText,
      ShowSigText,
      SigCapture,
      VerifySig
    ],
    bootstrap: [
      ClearSignature,
      DisplaySigDetails,
      LicenceInfo,
      SetSigText,
      ShowSigText,
      SigCapture,
      VerifySig
    ],
    exports: [
      SigCapture,
    ]
})
export class SigcaptxModule { }
