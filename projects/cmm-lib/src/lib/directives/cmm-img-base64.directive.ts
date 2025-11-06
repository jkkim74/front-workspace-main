import { Directive, ElementRef, Input } from '@angular/core';
import { LocaleConstants } from '../utils/LocaleConstants';

@Directive({
  selector: '[cmmImgBase64]'
})
export class CmmImgBase64Directive {
  private baseDir: string = LocaleConstants.contextRoot+'/angular';

  constructor(private el: ElementRef) { }

  @Input() set cmmImgBase64(value:string){
    const slashIdx: number = value.indexOf('/');
    const imgUrl = slashIdx===0 ? this.baseDir+value : this.baseDir+ '/' + value;

    this.toDataURL(imgUrl, (dataUrl) => {
      this.el.nativeElement.src = dataUrl;
    });
  }

  private toDataURL(url, callback) {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        var reader = new FileReader();
        reader.onloadend = function () {
            callback(reader.result);
        }
        reader.readAsDataURL(xhr.response);
    };
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.send();
  }

}
