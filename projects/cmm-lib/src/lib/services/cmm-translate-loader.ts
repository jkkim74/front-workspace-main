import { HttpClient } from '@angular/common/http';
import { TranslateLoader } from '@ngx-translate/core';
import { Observable, forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * 미사용 : ngx-translate 사용시 2개 이상의 json파일을 로딩하는 경우 이용
 * 용어와 메세지를 하나의 언어팩으로 구성하는 경우 적용
 */
export function translateLoader(http: HttpClient) {

  return new CmmTranslateLoader(http, [
    {prefix: 'assets/i18n/locale-', suffix: '.json'},
    {prefix: 'assets/i18n/message-', suffix: '.json'}
  ]);
}

export class CmmTranslateLoader implements TranslateLoader {

  constructor(
    private http: HttpClient,
    public resources: { prefix: string, suffix: string }[] = [{
      prefix: 'assets/i18n/locale-',
      suffix: '.json'
    }]) { }

  /**
   * Gets the translations from the server
   * @param lang
   * @returns {any}
   */
  public getTranslation(lang: string): any {

    return forkJoin(this.resources.map(config => {
      return this.http.get(`${config.prefix}${lang}${config.suffix}`);
    })).pipe(
      map(response => {
        return response.reduce((a, b) => {
          return Object.assign(a, b);
        });
      })
    );
  }
}

