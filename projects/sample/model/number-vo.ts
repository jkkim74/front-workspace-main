import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

export class NumberVo extends DefaultVo {
  public num: number; // default
  public int: number; // integer
  public n2: number; // 소수점 2자리
  public n6: number; // 소수점 6자리
  public max: number;
  public maxLen: number;
  public nullable: number|null;
  public percent: number; // 소수점 2자리
  public currency: number; // 소수점 2자리

  public groupInput: number;
  public selectbox: string;



  public num1_0: number; // 정수1자리
  public num2_0: number; // 정수2자리
  public num_2: number; // 소수점2자리
  public num16_2_4: number; // 16자리 소수점 최소2, 최대4
  public num3_1_2: number; // 정수3자리, 소수점 최소1, 최대2
  
  public bizNumber: string;
  public phoneNumber: string;
  public noPattern: string;

  constructor(){
    super();
    this.num = 0;
    this.int = 0;
    this.n2 = 0;
    this.n6 = 0;
    this.max = 0;
    this.maxLen = 0;
    this.nullable = null;
    this.percent = 0;
    this.currency = 0;

    this.groupInput = 0;
    this.selectbox = '';

    this.num1_0 = 0;
    this.num2_0 = 0;
    this.num_2 = 0;
    this.num16_2_4 = 0;
    this.num3_1_2 = 0;
    
    this.bizNumber = '';
    this.phoneNumber = '';
    this.noPattern = '';
  }

  public inputValid = {
    num: ValidUtil.max(100),
    max: ValidUtil.max(999),
    percent: ValidUtil.max(100),
    currency: ValidUtil.maxLength(5)
  };
}
