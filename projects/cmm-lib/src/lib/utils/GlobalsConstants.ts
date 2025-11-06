export class GlobalsConstants {
  // 모잠비크 샘플
  public static sctrTextFormat   = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/]; // 섹터코드 : 영문숫자포함4자리
  public static orgnCdTextFormat = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/]; // 조직코드: 영문숫자포함3자리

  public static sctrValidFormat   = '([A-Z0-9]{5})'; // 섹터코드 : 영문숫자포함4자리
  public static orgnCdValidFormat = '([A-Z0-9]{5})'; // 조직코드: 영문숫자포함3자리

  public static orgnCdMinLen = 5; // 조직코드최소길이

  // 한국 샘플
  // public static sctrTextFormat   = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/]; // 섹터코드 : 영문숫자포함4자리
  // public static orgnCdTextFormat = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/]; // 조직코드: 영문숫자포함3자리

  // public static sctrValidFormat   = '([A-Z0-9]{4})'; // 섹터코드 : 영문숫자포함4자리
  // public static orgnCdValidFormat = '([A-Z0-9]{3})'; // 조직코드: 영문숫자포함3자리

  // public static orgnCdMinLen = 3; // 조직코드최소길이

  // 카메룬 샘플
  // public static sctrTextFormat   = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/]; // 섹터코드 : 영문숫자포함4자리
  // public static orgnCdTextFormat = [/[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/, /[A-Z0-9]/]; // 조직코드: 영문숫자포함3자리

  // public static sctrValidFormat   = '([A-Z0-9]{5})'; // 섹터코드 : 영문숫자포함4자리
  // public static orgnCdValidFormat = '([A-Z0-9]{5})'; // 조직코드: 영문숫자포함3자리

  // public static orgnCdMinLen = 5; // 조직코드최소길이
}
