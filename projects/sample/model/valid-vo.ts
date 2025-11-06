import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class ValidVo extends DefaultVo {

  public required: string;
  public changeValid: string;
  public minLength: string;
  public maxLength: string;
  public byteMin: string;
  public byteMax: string;
  public lessThan: number;
  public greaterThan: number;
  public isDecimal: number;
  public patternNumber: number;

  public email: string;
  public telNumber: string;
  public isNumber: string;
  public isAlphabet: string;
  public isUpperNum: string;
  public isUpperNum2: string;
  public cntrNo: string;
  public hsCd: string;

  public isTime: string;
  public is24Time: string;
  public isDateTime: string;
  public isDate: string;

  public nonSpecial: string;
  public badChar: string;
  public equalLength: string;
  public equalString: string;

  public patternType_clr001: string;
  public patternType_clr002: string;

  public noValid_required: string;
  public noValid_equalLength: string;

  constructor(){
    super();

    this.required = '';
    this.changeValid = '';
    this.minLength = '';
    this.maxLength = '';
    this.byteMin = '';
    this.byteMax = '';
    this.lessThan = 0;
    this.greaterThan = 0;
    this.isDecimal = 0;
    this.patternNumber = 0;

    this.email = '';
    this.telNumber = '';
    this.isNumber = '';
    this.isAlphabet = '';
    this.isUpperNum = '';
    this.isUpperNum2 = '';
    this.cntrNo = '';
    this.hsCd = '';

    this.isTime = '';
    this.is24Time = '';
    this.isDateTime = '';
    this.isDate = '';

    this.nonSpecial = '';
    this.badChar = '';
    this.equalLength = '';
    this.equalString = '';

    this.patternType_clr001 = '';
    this.patternType_clr002 = '';

    this.noValid_required = '';
    this.noValid_equalLength = '';
  }

  public inputValid = {
    required: ValidUtil.required,
    changeValid: ValidUtil.maxLength(3),
    minLength: ValidUtil.minLength(3),
    maxLength: ValidUtil.maxLength(3),
    byteMin: ValidUtil.byteMin(2),
    byteMax: ValidUtil.byteMax(6),
    lessThan: ValidUtil.lessThan(100),
    greaterThan: ValidUtil.greaterThan(10),
    isDecimal: ValidUtil.isDecimal,
    patternNumber: ValidUtil.patternNumber('16,3'),
    email: ValidUtil.email,
    telNumber: ValidUtil.telNumber,
    isNumber: ValidUtil.isNumber,
    isAlphabet: ValidUtil.isAlphabet,
    isUpperNum: ValidUtil.isUpperNum,
    isUpperNum2: ValidUtil.isUpperNum2,
    cntrNo: ValidUtil.cntrNo,
    hsCd: ValidUtil.hsCd,
    isTime: ValidUtil.isTime,
    is24Time: ValidUtil.is24Time,
    isDateTime: ValidUtil.isDateTime,
    isDate: ValidUtil.isDate,
    nonSpecial: ValidUtil.nonSpecial,
    badChar: ValidUtil.badChar(['%','&']),
    equalLength: ValidUtil.equalLength(3),
    equalString: ValidUtil.equalString('A1,B2,C3'),
    patternType_clr001: ValidUtil.patternType('clr001'),
    patternType_clr002: ValidUtil.patternType('clr002'),
  };

  public inputValid2 = {
    required: ValidUtil.required,
    changeValid: [ValidUtil.required, ValidUtil.maxLength(5)],
    minLength: ValidUtil.minLength(1),
    maxLength: ValidUtil.maxLength(3),
    byteMin: ValidUtil.byteMin(2),
    byteMax: ValidUtil.byteMax(6),
    lessThan: ValidUtil.lessThan(100),
    greaterThan: ValidUtil.greaterThan(10),
    email: ValidUtil.email,
    isNumber: ValidUtil.isNumber,
    isAlphabet: ValidUtil.isAlphabet,
    isUpperNum: ValidUtil.isUpperNum,
    isUpperNum2: ValidUtil.isUpperNum2,
    cntrNo: ValidUtil.cntrNo,
    hsCd: ValidUtil.hsCd,
    isTime: ValidUtil.isTime,
    is24Time: ValidUtil.is24Time,
    isDateTime: ValidUtil.isDateTime,
    isDate: ValidUtil.isDate,
    nonSpecial: ValidUtil.nonSpecial,
    badChar: ValidUtil.badChar(['%','&']),
    equalLength: [ValidUtil.required, ValidUtil.equalLength(3), ValidUtil.isAlphabet],
    equalString: ValidUtil.equalString('A1,B2,C3'),
    patternType_clr001: ValidUtil.patternType('clr001'),
    patternType_clr002: ValidUtil.patternType('clr002'),
  };
}
