import { LocaleConstants } from './LocaleConstants';
import { ObjectUtil } from './ObjectUtil';

import moment from 'moment';

export class DateUtil {

   /**
   * 올해 1월 1일를 format형식(DD/MM/YYYY)으로 가져옴
   *
   * DateUtil.getYearFirstDay() -> DD/MM/YYYY
   */
  public static getYearFirstDay(): string {
    const today = new Date();
    return `${today.getFullYear()}-01-01`; // yyyy-01-01 형식 반환
  }
  /**
   * 현재날짜를 format형식(DD/MM/YYYY)으로 가져옴
   *
   * DateUtil.getToday() -> DD/MM/YYYY
   */
  public static getToday(addDays?: number): string {
    let rtnDay = new Date();
    if (addDays) {
      rtnDay = DateUtil.addDays(rtnDay, addDays);
    }
    return DateUtil.formatDate(rtnDay);
  }

  /**
   * 현재시간을 string으로 가져옴. cmm-timeinput에 바인딩
   * 12s, 12h, 24s, 24h(defulat)
   */
  public static getTime(timeTp?: string): string {
    let rtnTime = '';
    if (timeTp === '12s') {
      rtnTime = DateUtil.formatDate(new Date(), 'hh:mm:ss a').toUpperCase();
    } else if (timeTp === '12h') {
      rtnTime = DateUtil.formatDate(new Date(), 'hh:mm a').toUpperCase();
    } else if (timeTp === '24s') {
      rtnTime = DateUtil.formatDate(new Date(), 'HH:mm:ss');
    } else { // 24h
      rtnTime = DateUtil.formatDate(new Date(), 'HH:mm');
    }
    return rtnTime;
  }

  /**
   * 현재일시를 string으로 가져옴. cmm-datetime에 바인딩
   * 12s, 12h, 24s, 24h(defulat)
   */
  public static getDateTime(timeTp?: string): string {
    let rtnDateTime = '';
    if (timeTp === '12s') {
      rtnDateTime = DateUtil.formatDate(new Date(), LocaleConstants.dateFormat + ' hh:mm:ss a').toUpperCase();
    } else if (timeTp === '12h') {
      rtnDateTime = DateUtil.formatDate(new Date(), LocaleConstants.dateFormat + ' hh:mm a').toUpperCase();
    } else if (timeTp === '24s') {
      rtnDateTime = DateUtil.formatDate(new Date(), LocaleConstants.dateFormat + ' HH:mm:ss');
    } else { // 24h
      rtnDateTime = DateUtil.formatDate(new Date(), LocaleConstants.dateFormat + ' HH:mm');
    }
    return rtnDateTime;
  }

  /**
   * 현재년도를 가져옴
   *
   * DateUtil.getYear()
   */
  public static getYear(addYears?: number): string {
    let rtnDay = new Date();
    if (addYears) {
      rtnDay = DateUtil.addYear(rtnDay, addYears);
    }
    return DateUtil.formatDate(rtnDay, 'YYYY');
  }

  /**
   * 현재분기를 가져옴
   *
   * DateUtil.getQuarter()
   */
  public static getQuarter(inDate?: Date): string {
    if (!inDate) {
      inDate = new Date();
    }
    const quarter = Math.floor((inDate.getMonth() + 3) / 3);
    return 'Q' + quarter + ' ' + inDate.getFullYear();
  }

  /**
   * Date컴포넌트에서 조회된 string 날짜를 Date형으로 변환
   * none, 24h, 24s, YYYYMMDD
   */
  public static stringToDate(inDate: string, timeTp?: string): Date {
    let momentValue: any;
    if (!timeTp) {
      momentValue = moment(inDate, LocaleConstants.dateFormat);
    } else if (timeTp === '24h') {
      momentValue = moment(inDate, LocaleConstants.dateFormat + ' HH:mm');
    } else if (timeTp === '24s') {
      momentValue = moment(inDate, LocaleConstants.dateFormat + ' HH:mm:ss');
    } else { // 24h
      momentValue = moment(inDate, 'YYYYMMDD');
    }
    return momentValue.toDate();
  }
  public static stringToTimestamp(inDate: string, timeTp?: string): string {
    if (ObjectUtil.isBlank(inDate)) {
      return '';
    }
    const inputDate: Date = this.stringToDate(inDate, timeTp);
    return inputDate.getTime() + '';
  }

  /**
   * Date add days
   *
   * DateUtil.addDays(new Date(), 1)
   */
  public static addDays(inDate: Date, addDays: number): Date {
    const momentValue = moment(inDate);
    return momentValue.add(addDays, 'days').toDate();
  }

  /**
   * Date add Year
   *
   * DateUtil.addYear(new Date(), 1)
   */
  public static addYear(inDate: Date, addYear: number): Date {
    const momentValue = moment(inDate);
    return momentValue.add(addYear, 'years').toDate();
  }

  /**
   * Date add Months
   *
   * DateUtil.addMonths(new Date(), 1)
   */
  public static addMonths(inDate: Date, addMonths: number): Date {
    const momentValue = moment(inDate);
    return momentValue.add(addMonths, 'months').toDate();
  }

  /**
   * Date add Seconds
   *
   * DateUtil.addSeconds(new Date(), 1)
   */
  public static addSeconds(inDate: Date, addSeconds: number): Date {
    const momentValue = moment(inDate);
    return momentValue.add(addSeconds, 'seconds').toDate();
  }

  /**
   * Different Days
   *
   * DateUtil.diffDays(new Date(), new Date())
   */
  public static diffDays(sDate: Date, eDate: Date): number {
    const start = moment(sDate);
    const end = moment(eDate);
    const duration = moment.duration(end.diff(start));
    return duration.asDays();
  }

  /**
   * Different Seconds
   *
   * DateUtil.diffSeconds(new Date(), new Date())
   */
  public static diffSeconds(sDate: Date, eDate: Date): number {
    const start = moment(sDate);
    const end = moment(eDate);
    const duration = moment.duration(end.diff(start));
    return duration.asSeconds();
  }

  /**
   * 해당 일자의 월의 시작일
   */
  public static startDayMonth(inDate: Date): Date {
    return moment(inDate).startOf('month').toDate();
  }

  /**
   * 해당 일자의 월의 마지막일
   */
  public static lastDayMonth(inDate: Date): Date {
    return moment(inDate).endOf('month').toDate();
  }

  /**
   * 해당 일자의 월의 시작일
   */
  public static startDayYear(inDate: Date): Date {
    return moment(inDate).startOf('year').toDate();
  }

  /**
   * 해당 일자의 월의 마지막일
   */
  public static lastDayYear(inDate: Date): Date {
    return moment(inDate).endOf('year').toDate();
  }

  /**
   * 날짜를 format형식(DD/MM/YYYY)으로 변환
   *
   * DateUtil.formatDate(new Date()) -> DD/MM/YYYY
   */
  public static formatDate(inDate: Date, format?: string): string {
    const momentValue = moment(inDate);
    if (!format) {
      format = LocaleConstants.dateFormat;
    }
    return momentValue.format(format);
  }

  /**
   * DB에서 조회된 String형식(YYYYMMDD)의 날짜를 DD/MM/YYYY 형식으로 변환
   *
   * DateUtil.formatStringDate('20171029') -> 29/10/2017
   */
  public static formatStringDate(inDate: string, format?: string): string {
    if (ObjectUtil.isBlank(inDate)) {
      return '';
    }
    const momentValue = moment(inDate, 'YYYYMMDD');
    if (!format) {
      format = LocaleConstants.dateFormat;
    }
    return momentValue.format(format);
  }

  /**
   * Dateinput컴포넌트에서 생성된 DD/MM/YYYY 형식의 날짜를 String형식(YYYYMMDD)의 날짜로 변환
   *
   * DateUtil.formatDateString('29/10/2017') -> 20171029
   */
  public static formatDateString(inDate: string, format?: string): string {
    if (ObjectUtil.isBlank(inDate)) {
      return '';
    }
    const momentValue = moment(inDate, LocaleConstants.dateFormat);
    if (!format) {
      format = 'YYYYMMDD';
    }
    return momentValue.format(format);
  }

  /**
   * 입력날짜(DD/MM/YYYY)가 유효한 날짜인지 체크
   *
   * DateUtil.isValid('30/02/2018') -> false
   */
  public static isValid(chkDate: string): boolean {
    const isValid = moment(chkDate, LocaleConstants.dateFormat, true).isValid();
    return isValid;
  }

  /**
   * 시작일자가 종료일자보다 크면 false
   *
   * DateUtil.checkDateRange('30/03/2018', '30/02/2018') -> false
   */
  public static checkDateRange(startDate: string, endDate: string, format?: string): boolean {
    if (ObjectUtil.isBlank(startDate) || ObjectUtil.isBlank(endDate)) {
      return true;
    }
    if (!format) {
      format = LocaleConstants.dateFormat;
    }
    const strtDt = moment(startDate, format);
    const endDt = moment(endDate, format);
    if (strtDt > endDt) {
      return false;
    } else {
      return true;
    }
  }

  /**
   * Date관련 Component Option
   *
   * monthNames: ['Janvier','Février','Mars','Avril','Mai','Juin', 'Juillet','Août','Septembre','Octobre','Novembre','Décembre'],
   * dayNames: ['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],
   * dayNames3: ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'],
   */
  public static getDateLocale(locale: string): any {
    let rtnObj;
    if (locale === 'ko-KR') {
      rtnObj = {
        format: 'YYYY-MM-DD',
        closeText: "닫기",
        prevText: "이전달",
        nextText: "다음달",
        currentText: "오늘",
        weekHeader: "주",
        applyLabel: '적용',
        cancelLabel: '취소',
        fromLabel: '부터',
        toLabel: '까지',
        customRangeLabel: '사용자 범위',
        daysOfWeek: ['일', '월', '화', '수', '목', '금', '토'],
        monthNames: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
        direction: 'ltr',
        yearSuffix: "년"
      };
    } else {
      rtnObj = {
        format: LocaleConstants.dateFormat,
        cancelLabel: 'Clear'
      };
    }
    return rtnObj;
  }

  public static getDateRange(locale: string): any {
    let rtnObj;
    if (locale === 'ko-KR') {
      rtnObj = {
        '오늘': [moment(), moment()],
        '어제': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
        '지난 7일': [moment().subtract(6, 'days'), moment()],
        '지난 30일': [moment().subtract(29, 'days'), moment()],
        '이번 달': [moment().startOf('month'), moment().endOf('month')],
        '지난 달': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
      };
    } else {
      rtnObj = {
        'Today': [moment(), moment()],
        'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
        'Last 7 Days': [moment().subtract(6, 'days'), moment()],
        'Last 30 Days': [moment().subtract(29, 'days'), moment()],
        'This Month': [moment().startOf('month'), moment().endOf('month')],
        'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
      };
    }
    return rtnObj;
  }
}
