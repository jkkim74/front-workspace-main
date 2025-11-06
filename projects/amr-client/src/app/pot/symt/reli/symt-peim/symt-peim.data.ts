// src/app/data.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root' // 이 서비스는 애플리케이션 전체에서 사용할 수 있습니다
})
export class symtPeimData {
  public gridLayout0 = [
    { header: '시도', binding: 'ciPr', width: '*', align: 'center' },
    { header: '시군', binding: 'ciCo', width: '*', align: 'center' },
    { header: '농기계보유대수(대)', binding: 'ctMchnId', width: '*', align: 'right' },
    { header: '임대건수(건)', binding: 'ctRcptSeq', width: '2*', align: 'right' },
    { header: '임대일수(일)', binding: 'ctrentlPerd', width: '2*', align: 'right' },
    { header: '농기계당 이용일수', binding: 'daysUsed', width: '2*', align: 'right' },
    { header: '임대농기계 작업면적(ha)', binding: 'sumHa', width: '2*', align: 'right' },
    { header: '이용농가수(명)', binding: 'ctYcgMbrNo', width: '2*', align: 'right' },
    { header: '임대료징수현황(원)', binding: 'ctPayAmt', width: '2*', align: 'right' },
  ];

  public gridLayout1 = [
    { header: '시도', binding: 'ciPr', width: '*', align: 'center' },
    { header: '시군', binding: 'ciCo', width: '*', align: 'center' },
    { header: '기종명', binding: 'finalNm', width: '3*', align: 'left' },
    { header: '보유량(대)', binding: 'mchnId', width: '*', align: 'right', aggregate: 'Sum' },
    { header: '임대료(원/일)', binding: 'avgRentlAmt', width: '*', align: 'right' },
    { header: '사용농가(명)', binding: 'ctMbrNo', width: '*', align: 'right', aggregate: 'Sum' },
    { header: '연간임대일수(일)', binding: 'rentl_pred', width: '*', align: 'right', aggregate: 'Sum' },
    { header: '비고', binding: 'cmmt', width: '*', align: 'left' },
  ];

  public gridLayout2 = [
    { header: '시도', binding: 'ciPr', width: '*', align: 'center' },
    { header: '시군', binding: 'ciCo', width: '*', align: 'center' },
    {
      header: '수리비(원)', columns: [
        { header: '계', binding: 'reprAmt', width: '*', align: 'right' },
        { header: '지자체 부담', binding: 'reprAmt', width: '*', align: 'right' },
        { header: '농가 부담', binding: '', width: '*', align: 'right' },
      ]
    },
  ];

  public gridLayout3 = [
    { header: '시도', binding: 'ciPr', width: '*', align: 'center' },
    { header: '시군', binding: 'ciCo', width: '*', align: 'center' },
    { header: '보유농기계 대수(대)', binding: 'ctMchnId', width: '*', align: 'right' },
    { header: '가입대상 농기계(대)', binding: 'ctInsrCd', width: '*', align: 'right' },
    { header: '가입대수(대)', binding: 'ctInsrCd', width: '*', align: 'right' },
    { header: '보험료(원)', binding: '', width: '*', align: 'right' },
    { header: '비고', binding: '', width: '2*', align: 'right' },
  ];

  public gridLayout4 = [
    { header: '시도', binding: 'ciPr', width: '*', align: 'center', aggregate: 'Cnt' },
    { header: '시군', binding: 'ciCo', width: '*', align: 'center' },
    { header: '사고일자', binding: 'accYmd', width: '*', align: 'center' },
    { header: '농기계상세기종', binding: 'mchnDtlNm', width: '3*', align: 'left' },
    { header: '사고내용', binding: 'accDetail', width: '3*', align: 'left' },
    { header: '사고이유', binding: 'accReason', width: '3*', align: 'left' },
    { header: '농업기계 피해액(원)', binding: 'damageAmt', width: '2*', align: 'right', aggregate: 'Sum' },
    {
      header: '인명피해(명)', columns: [
        { header: '소계', binding: 'casualties', width: '*', aggregate: 'Sum' },
        { header: '부상', binding: 'accInjury', width: '*', aggregate: 'Sum' },
        { header: '사망', binding: 'accDeath', width: '*', aggregate: 'Sum' },
      ]
    },
  ];

  public gridLayout5 = [
    { header: '시도', binding: 'ciPr', width: '*', align: 'center' },
    { header: '시군', binding: 'ciCo', width: '*', align: 'center' },
    { header: '농작업 대행농기계(대)', binding: 'ctMchnId', width: '*', align: 'center' },
    { header: '농작업 대행일수(일)', binding: 'ctrentlPerd', width: '*', align: 'center' },
    { header: '작업면적(ha)', binding: 'sumHa', width: '*', align: 'center' },
    { header: '수혜 농가수(호)', binding: 'ctYcgMbrNo', width: '*', align: 'center' },
    { header: '농작업 대행 수수료 징수액(원)', binding: 'ctPayAmt', width: '*', align: 'center' },
    { header: '비고', binding: '', width: '3*', align: 'center' },
  ];

  public gridLayout6 = [
    { header: '시도', binding: 'ciPr', width: '*', align: 'center' },
    { header: '시군', binding: 'ciCo', width: '*', align: 'center' },
    {
      header: '임대농기계구입', columns: [
        { header: '사업비(원)', binding: 'ctPurchsAmt', width: '*', align: 'right' },
        { header: '계(대)', binding: 'ctAllRus', width: '*', align: 'right' },
        { header: '밭농사용', binding: 'ctRus1', width: '*', align: 'right' },
        { header: '벼농사용', binding: 'ctRus2', width: '*', align: 'right' },
        { header: '과수용', binding: 'ctRus3', width: '*', align: 'right' },
        { header: '축산용', binding: 'ctRus4', width: '*', align: 'right' },
        { header: '공용', binding: 'ctRus5', width: '*', align: 'right' },
      ]
    },
    { header: '비고', binding: '', width: '*', align: 'right' },
  ];

  constructor() { }
}