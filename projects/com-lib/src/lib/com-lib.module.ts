import { NgModule } from '@angular/core';

import { MatListModule } from '@angular/material/list';
import { WjGridDetailModule } from '@grapecity/wijmo.angular2.grid.detail'; // Grid in Grid
import { SlickCarouselModule } from 'ngx-slick-carousel';
// Com Module
import { CmmLibModule } from 'cmm-lib';
import { ComLibComponent } from './com-lib.component';

import { CodeDetlLoadPopupComponent } from './popup/code-detl-load-popup/code-detl-load-popup.component';
import { CodeDetlMltPopupComponent } from './popup/code-detl-mlt-popup/code-detl-mlt-popup.component';
import { CodeDetlPopupComponent } from './popup/code-detl-popup/code-detl-popup.component';
import { ComCoDclrCdPopupComponent } from './popup/com-co-dclr-cd-popup/com-co-dclr-cd-popup.component';
import { ComCoDclrCdTpPopupComponent } from './popup/com-co-dclr-cd-tp-popup/com-co-dclr-cd-tp-popup.component';
import { ComCoDetlPopupComponent } from './popup/com-co-detl-popup/com-co-detl-popup.component';
import { ComCoMltPopupComponent } from './popup/com-co-mlt-popup/com-co-mlt-popup.component';
import { ComCoPopupComponent } from './popup/com-co-popup/com-co-popup.component';
import { ComCoUserPopupComponent } from './popup/com-co-user-popup/com-co-user-popup.component';
import { ComCoTpPopupComponent } from './popup/com-co-tp-popup/com-co-tp-popup.component';
import { ComEmpPopupComponent } from './popup/com-emp-popup/com-emp-popup.component';
import { ComEmrgMtrPopupComponent } from './popup/com-emrg-mtr-popup/com-emrg-mtr-popup.component';
import { ComIttOrgnPopupComponent } from './popup/com-itt-orgn-popup/com-itt-orgn-popup.component';
import { ComIttOrgnMltPopupComponent } from './popup/com-itt-orgn-mlt-popup/com-itt-orgn-mlt-popup.component';
import { ComIttPopupComponent } from './popup/com-itt-popup/com-itt-popup.component';
import { ComIttUserPopupComponent } from './popup/com-itt-user-popup/com-itt-user-popup.component';
import { ComNtcMtrPopupComponent } from './popup/com-ntc-mtr-popup/com-ntc-mtr-popup.component';
import { ComOrgnMltPopupComponent } from './popup/com-orgn-mlt-popup/com-orgn-mlt-popup.component';
import { ComOrgnPopupComponent } from './popup/com-orgn-popup/com-orgn-popup.component';
import { ComOrgnTreePopupComponent } from './popup/com-orgn-tree-popup/com-orgn-tree-popup.component';
import { ComOrgnTpPopupComponent } from './popup/com-orgn-tp-popup/com-orgn-tp-popup.component';
import { ComBaseInfoLoadPopupComponent } from './popup/com-base-info-load-popup/com-base-info-load-popup.component';
import { ComCntrScnImgePopupComponent } from './popup/com-cntr-scn-imge-popup/com-cntr-scn-imge-popup.component';
import { ComCntyittPopupComponent } from './popup/com-cntyitt-popup/com-cntyitt-popup.component';
import { ComCoDclrCdMltPopupComponent } from './popup/com-co-dclr-cd-mlt-popup/com-co-dclr-cd-mlt-popup.component';
import { ComOrgnTpMltPopupComponent } from './popup/com-orgn-tp-mlt-popup/com-orgn-tp-mlt-popup.component';
import { ComRolePopupComponent } from './popup/com-role-popup/com-role-popup.component';
import { ComScrnIdPopupComponent } from './popup/com-scrn-id-popup/com-scrn-id-popup.component';
import { ComDocCdPopupComponent } from './popup/com-doc-cd-popup/com-doc-cd-popup.component';

// Quick Popup
import { ComAiQpopupComponent } from './qpopup/com-ai-qpopup/com-ai-qpopup.component';
import { ComCntyIttQpopupComponent } from './qpopup/com-cnty-itt-qpopup/com-cnty-itt-qpopup.component';
import { ComCodeDetlQpopupComponent } from './qpopup/com-code-detl-qpopup/com-code-detl-qpopup.component';
import { ComCstmAcQpopupComponent } from './qpopup/com-cstm-ac-qpopup/com-cstm-ac-qpopup.component';
import { ComEmrgMtrQpopupComponent } from './qpopup/com-emrg-mtr-qpopup/com-emrg-mtr-qpopup.component';
import { ComHldyQpopupComponent } from './qpopup/com-hldy-qpopup/com-hldy-qpopup.component';
import { ComImpvOpinQpopupComponent } from './qpopup/com-impv-opin-qpopup/com-impv-opin-qpopup.component';
// wijmo
import { WijmoDateinputComponent } from './wijmo/wijmo-dateinput/wijmo-dateinput.component';
import { WijmoDateinputCustomComponent } from './wijmo/wijmo-dateinput-custom/wijmo-dateinput-custom.component';
import { WijmoDatetimeComponent } from './wijmo/wijmo-datetime/wijmo-datetime.component';
import { WijmoNumberinputComponent } from './wijmo/wijmo-numberinput/wijmo-numberinput.component';
import { WijmoTextinputComponent } from './wijmo/wijmo-textinput/wijmo-textinput.component';
import { WijmoCheckboxComponent } from './wijmo/wijmo-checkbox/wijmo-checkbox.component';
import { WijmoRadioboxComponent } from './wijmo/wijmo-radiobox/wijmo-radiobox.component';
import { WijmoSelectboxComponent } from './wijmo/wijmo-selectbox/wijmo-selectbox.component';
import { WijmoCodeDetlPopupComponent } from './wijmo/wijmo-code-detl-popup/wijmo-code-detl-popup.component';
import { WijmoCoDclrCdPopupComponent } from './wijmo/wijmo-co-dclr-cd-popup/wijmo-co-dclr-cd-popup.component';
import { WijmoCoPopupComponent } from './wijmo/wijmo-co-popup/wijmo-co-popup.component';

// import * as jQuery from 'jquery';
import { ComDynamicInputComponent } from './components/com-dynamic-input/com-dynamic-input.component';
import { ComDynamicViewComponent } from './components/com-dynamic-view/com-dynamic-view.component';
import { ComDynamicMdfyInputComponent } from './components/com-dynamic-mdfy-input/com-dynamic-mdfy-input.component';
import { ComDynamicMdfyViewComponent } from './components/com-dynamic-mdfy-view/com-dynamic-mdfy-view.component';
import { ComDynamicGridInputComponent } from './components/com-dynamic-grid-input/com-dynamic-grid-input.component';
import { ComDynamicGridViewComponent } from './components/com-dynamic-grid-view/com-dynamic-grid-view.component';
import { ComDynamicGridMdfyInputComponent } from './components/com-dynamic-grid-mdfy-input/com-dynamic-grid-mdfy-input.component';
import { ComDynamicGridMdfyViewComponent } from './components/com-dynamic-grid-mdfy-view/com-dynamic-grid-mdfy-view.component';
import { ComDynamicReffNoInputComponent } from './components/com-dynamic-reffno-input/com-dynamic-reffno-input.component';
import { WijmoIttPopupComponent } from './wijmo/wijmo-itt-popup/wijmo-itt-popup.component';
import { ComLblPopupComponent } from './popup/com-lbl-popup/com-lbl-popup.component';
import { ComDocColPopupComponent } from './popup/com-doc-col-popup/com-doc-col-popup.component';
import { WijmoColColPopupComponent } from './wijmo/wijmo-doc-col-popup/wijmo-doc-col-popup.component';
import { WijmoUserPopupComponent } from './wijmo/wijmo-user-popup/wijmo-user-popup.component';
import { ComUserPopupComponent, ComUserPopupResolveService } from './popup/com-user-popup/com-user-popup.component';
import { ComPartsMasterPopupComponent } from './popup/com-parts-master-popup/com-parts-master-popup.component';
import { ComBussPartnerPopupComponent } from './popup/com-buss-partner-popup/com-buss-partner-popup.component';
import { ComMchnMasterPopupComponent } from './popup/com-mchn-master-popup/com-mchn-master-popup.component';
import { ComMchnCdPopupComponent } from './popup/com-mchn-cd-popup/com-mchn-cd-popup.component';
import { ComMkrPopupComponent } from './popup/com-mkr-popup/com-mkr-popup.component';
import { ComPartsInPopupComponent, ComPartsInPopupResolveService } from './popup/com-parts-in-popup/com-parts-in-popup.component';
import { ComPartsToursInPopupComponent, ComPartsToursInPopupResolveService } from './popup/com-parts-tours-in-popup/com-parts-tours-in-popup.component';
import { ComMchnGroupPopupComponent, ComMchnGroupPopupResolveService } from './popup/com-mchn-group-popup/com-mchn-group-popupcomponent';
import { ComPartsMasterToursPopupComponent } from './popup/com-parts-master-tours-popup/com-parts-master-tours-popup.component';
// import { ComPartsMasterPopupComponent } from './popup/com-parts-master-popup/com-parts-master-popup.component';


@NgModule({
  imports: [
    MatListModule,
    WjGridDetailModule,
    SlickCarouselModule,
    /* App Module */
    CmmLibModule
  ],
  declarations: [
    ComLibComponent,

    CodeDetlLoadPopupComponent,
    CodeDetlMltPopupComponent,
    CodeDetlPopupComponent,
    ComBaseInfoLoadPopupComponent,
    ComCntrScnImgePopupComponent,
    ComCntyittPopupComponent,
    ComCoDclrCdMltPopupComponent,
    ComCoDclrCdPopupComponent,
    ComCoDclrCdTpPopupComponent,
    ComCoDetlPopupComponent,
    ComCoMltPopupComponent,
    ComCoPopupComponent,
    ComCoTpPopupComponent,
    ComCoUserPopupComponent,
    ComEmpPopupComponent,
    ComEmrgMtrPopupComponent,
    ComIttOrgnPopupComponent,
    ComIttOrgnMltPopupComponent,
    ComIttPopupComponent,
    ComIttUserPopupComponent,
    ComNtcMtrPopupComponent,
    ComOrgnMltPopupComponent,
    ComOrgnPopupComponent,
    ComOrgnTpMltPopupComponent,
    ComOrgnTpPopupComponent,
    ComOrgnTreePopupComponent,
    ComRolePopupComponent,
    ComScrnIdPopupComponent,
    ComLblPopupComponent,
    ComDocCdPopupComponent,
    ComDocColPopupComponent,

    ComAiQpopupComponent,
    ComCntyIttQpopupComponent,
    ComCodeDetlQpopupComponent,
    ComCstmAcQpopupComponent,
    ComEmrgMtrQpopupComponent,
    ComHldyQpopupComponent,
    ComImpvOpinQpopupComponent,
    // wijmo
    WijmoDateinputComponent,
    WijmoDateinputCustomComponent,
    WijmoDatetimeComponent,
    WijmoNumberinputComponent,
    WijmoTextinputComponent,
    WijmoCheckboxComponent,
    WijmoRadioboxComponent,
    WijmoSelectboxComponent,
    WijmoCodeDetlPopupComponent,
    WijmoCoDclrCdPopupComponent,
    WijmoCoPopupComponent,
    WijmoUserPopupComponent,
    WijmoIttPopupComponent,
    WijmoColColPopupComponent,
    ComDynamicInputComponent,
    ComDynamicViewComponent,
    ComDynamicMdfyInputComponent,
    ComDynamicMdfyViewComponent,
    ComDynamicGridInputComponent,
    ComDynamicGridViewComponent,
    ComDynamicGridMdfyInputComponent,
    ComDynamicGridMdfyViewComponent,
    ComDynamicReffNoInputComponent,

    ComUserPopupComponent,
    ComPartsMasterPopupComponent,
    ComBussPartnerPopupComponent,
    ComMchnMasterPopupComponent,
    ComMchnGroupPopupComponent,
    ComMchnCdPopupComponent,
    ComMkrPopupComponent,
    ComPartsInPopupComponent,
    ComPartsToursInPopupComponent,
    ComPartsMasterToursPopupComponent,
  ],
  
  exports: [
    ComLibComponent,
    ComEmrgMtrPopupComponent,
    
    // wijmo
    WijmoDateinputComponent,
    WijmoDateinputCustomComponent,
    WijmoDatetimeComponent,
    WijmoNumberinputComponent,
    WijmoTextinputComponent,
    WijmoCheckboxComponent,
    WijmoRadioboxComponent,
    WijmoSelectboxComponent,
    WijmoCodeDetlPopupComponent,
    WijmoCoDclrCdPopupComponent,
    WijmoCoPopupComponent,
    WijmoUserPopupComponent,
    WijmoIttPopupComponent,
    WijmoColColPopupComponent,

    ComDynamicInputComponent,
    ComDynamicViewComponent,
    ComDynamicMdfyInputComponent,
    ComDynamicMdfyViewComponent,
    ComDynamicGridInputComponent,
    ComDynamicGridViewComponent,
    ComDynamicGridMdfyInputComponent,
    ComDynamicGridMdfyViewComponent,
    ComDynamicReffNoInputComponent
  ],
  providers: [
    ComMchnGroupPopupResolveService,
    ComPartsInPopupResolveService,
    ComUserPopupResolveService,
    ComPartsToursInPopupResolveService,
  ]
})
export class ComLibModule { }
