import { ElementRef, Component } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CmmCodeService, CmmLocaleService, CmmPrintService } from 'cmm-lib';
import { CmmPdfBase } from 'cmm-lib';
// import { QRCodeComponent } from 'angularx-qrcode';

/**
 * Composant de base
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'smp-rt-pdf0101',
  templateUrl: './rt-pdf0101.component.html',
  styleUrls: ['./rt-pdf0101.component.css']
})
export class RtPdf0101Component extends CmmPdfBase{
  // 인쇄물에 사용되는 코드목록
  public codeSet = 'COM_0016, CAG_0013';
  // QR코드
  // @ViewChild('qrcode') private qrcode: QRCodeComponent;

  constructor(
    public localeService: CmmLocaleService,
    public cmmCodeService: CmmCodeService,
    public cmmPrintService: CmmPrintService,
    public modalService: BsModalService, // 모달 메세지
    public elRef: ElementRef
  ) {
    super(localeService, cmmCodeService, cmmPrintService, modalService, elRef);
  }

  public printPDF(printParam: any){
    super.init(this.codeSet).then(()=>{ // 초기화
      setTimeout(()=>{
        this.generatePDF(); // PDF 코딩
        super.exportPDF(); // PDF 생성
      });
    });
  }

  private generatePDF(){
    super.drawPdfBorder(); // 문서 Border 생성시
    this.drawOutline(); // Layout 생성
    this.drawText(); // 라벨 생성

    this.doc!.addPage(); // 다음페이지 생성

    super.drawPdfBorder();
    this.drawOutline();
    this.drawText();
  }

  private drawOutline(){
    this.posY = 0;
    this.arrY = [];
    this.doc!.paths.moveTo(0, this.movY(60)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
    // 1Line
    this.doc!.paths.moveTo(150, this.movY(22)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(150, this.preY).lineTo(150, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(270, this.preY).lineTo(270, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(400, this.preY).lineTo(400, this.posY).stroke(this.thinPen);
    // 2Line
    this.doc!.paths.moveTo(0, this.movY(22)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(270, this.preY).lineTo(270, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(335, this.preY).lineTo(335, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(400, this.preY).lineTo(400, this.posY).stroke(this.thinPen);
    // 3Line
    this.doc!.paths.moveTo(150, this.movY(22)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(150, this.preY).lineTo(150, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(270, this.preY).lineTo(270, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(335, this.preY).lineTo(335, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(400, this.preY).lineTo(400, this.posY).stroke(this.thinPen);
    // 4Line
    this.doc!.paths.moveTo(0, this.movY(22)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(270, this.preY).lineTo(270, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(400, this.preY).lineTo(400, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(465, this.preY).lineTo(465, this.posY).stroke(this.thinPen);
    // 5Line
    this.doc!.paths.moveTo(150, this.movY(22)).lineTo(270, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(420, this.posY).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(150, this.preY).lineTo(150, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(270, this.preY).lineTo(270, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(420, this.preY).lineTo(420, this.posY).stroke(this.thinPen);
    // 6Line
    this.doc!.paths.moveTo(0, this.movY(22)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
    this.doc!.paths.moveTo(270, this.preY).lineTo(270, this.posY).stroke(this.thinPen);

    this.doc!.paths.moveTo(0, this.movY(22)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);

    this.doc!.paths.moveTo(0, this.movY(22)).lineTo(this.doc!.width, this.posY).stroke(this.thinPen);
  }

  private drawText(){
    // console.log('drawText > qrText: ' + this.qrText);
    // this.qrcode.ngOnChanges();
    // const qrImg = this.qrcode.qrcElement.nativeElement.querySelector("img").src;
    // console.log(this.qrcode.qrdata);
    
    // this.doc!.drawImage(qrImg, 1, 1);
    this.doc!.drawText('T1', 0, 16, { width: this.doc!.width, font: this.title, align: this.alignCenter});
    // 1Line
    this.doc!.drawText(this.label('2. ','L_EXPPN',' & ','L_ADDR'), 2, this.arrY[1], { font: this.bold });
    this.doc!.drawText('  KOREA TRADING COMPANY LTD', undefined, undefined, { font: this.normal });
    this.doc!.drawText('  95, DUNSAN-DAERO 117BEON-GIL, SEO-GU, DAEJEON, REPUBLIC OF KOREA', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('L_TIN'), 152, this.arrY[1], { font: this.bold });
    this.doc!.drawText('KR000000000000000001', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('1. ','L_DCLR_PT'), 272, this.arrY[1], { font: this.bold });
    this.doc!.drawText('T1', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('L_DPRP'), 402, this.arrY[1], { font: this.bold });
    this.doc!.drawText('MZMPT Maquto', undefined, undefined, { font: this.normal });
    // 2Line
    this.doc!.drawText(this.label('3. ','L_FRM_PRT'), 272, this.arrY[2], { font: this.bold });
    this.doc!.drawText('1 of 1', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('4. ','L_PDLS_GCNT'), 337, this.arrY[2], { font: this.bold });
    this.doc!.drawText('1', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('L_RGSR_NO',' & ','L_DT'), 402, this.arrY[2], { font: this.bold });
    this.doc!.drawText('MZMPT-2021-TOT-00001-1     08/09/2021', undefined, undefined, { font: this.normal });
    // 3Line
    this.doc!.drawText(this.label('7. ','T_IMPPN',' & ','L_ADDR'), 2, this.arrY[3], { font: this.bold });
    this.doc!.drawText('  SOUTH AFRICA TRADING COMPANY LTD', undefined, undefined, { font: this.normal });
    this.doc!.drawText('  128 TERRACE ROAD, SEBENZA, JOHANNESBUG, 1609 SOUTH AFRICA', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('L_TIN'), 152, this.arrY[3], { font: this.bold });
    this.doc!.drawText('ZA000000000000000001', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('5. ','L_PCKG_GCNT'), 272, this.arrY[3], { font: this.bold });
    this.doc!.drawText('1', undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('6. ','L_CNTR_YN'), 337, this.arrY[3], { font: this.bold });
    this.doc!.drawText(this.comCode('COM_0016', 'Y'), undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('L_REFF_NO'), 402, this.arrY[3], { font: this.bold });
    this.doc!.drawText('H0001-2021-TRN-000002-I', undefined, undefined, { font: this.normal });
    // 4Line
    this.doc!.drawText(this.label('8. ','L_TRNP_MEAN_CD'), 272, this.arrY[4], { font: this.bold });
    this.doc!.drawText(this.comCode('CAG_0013', '30'), undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('10. ','L_EXP_CNTY_PRT'), 402, this.arrY[4], { font: this.bold });
//    this.doc!.drawText(this.cntyCode('KR', 'CL'), undefined, undefined, { font: this.normal });

    this.doc!.drawText(this.label('12. ','L_DSTN_CNTY_PRT'), 467, this.arrY[4], { font: this.bold });
//    this.doc!.drawText(this.cntyCode('KR', 'ZA'), undefined, undefined, { font: this.normal });

    
  }
  
}




