import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

/**
 * !==innerHtml이 style을 가질수 있게한다.==!
 * <span [innerHtml]="orgnHtml | cmmSafehtml"></span>
 *
 * Jeong SeungJin
 */
@Pipe({
  name: 'cmmSafehtml'
})
export class CmmSafehtmlPipe implements PipeTransform {

  constructor(private sanitized: DomSanitizer) {}

  transform(value: any, args?: any): any {
    return this.sanitized.bypassSecurityTrustHtml(value);
  }

}
