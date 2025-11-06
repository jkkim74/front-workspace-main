import {DefaultVo} from 'cmm-lib';

/**
 * 통관에서만 사용된 메세지처리
 * 서버에서 직접 메세지를 조회하여 처리함
 * 그럴 하등의 이유가 없음에도 개발자의 착오로 처리된 것으보 보여짐
 * 해당 VO를 사용한 프로그램은 수정이 필요할 것으로 여겨짐
 */
export class ComMsgLangVo extends DefaultVo {

    public msgId: string;
    // public langCd: string;
    public msgNm: string;
    public delYn: string;

    constructor() {
        super();
        this.msgId = '';
        this.langCd = '';
        this.msgNm = '';
        this.delYn = '';
    }
}
