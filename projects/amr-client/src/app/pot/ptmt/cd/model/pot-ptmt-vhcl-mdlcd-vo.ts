import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * @TODO 번역필요
 * !== 차량모델코드 Vo==!
 *
 * Lyu Hyunju
 */
export class PotPtmtVhclMdlCdVo extends DefaultVo{
    /** @TODO : 번역필요 !== 차량모델코드 ==! */
    public vhclMdlCd: string;

    /** @TODO : 번역필요 !== 차량모델명 ==! */
    public vhclMdlNm: string;

    /** @TODO : 번역필요 !== 차량제조사코드 ==! */
    public vhclMnurCd: string;

    /** @TODO : 번역필요 !== 차량제조사코드 ==! */
    public vhclMnurNm: string;

    /** Suppression ON !== 삭제여부 ==! */
    public delYn: string;

    /** ID du premier enregistrant  !== 최초등록자ID ==! */
    public frstRegstId: string;

    /** Date et heure de premier enregistrement !== 최초등록일시 ==! */
    public frstRgsrDttm: string;

    /** ID du modificateur final !== 최종변경자ID ==! */
    public lastChprId: string;

    /** Date et heure de modification finale !== 최종변경일시 ==! */
    public lastChgDttm: string;


    constructor(){
        super();

        this.vhclMdlCd = '';
        this.vhclMdlNm = '';
        this.vhclMnurCd = '';
        this.vhclMnurNm= '';
        this.delYn = '';
        this.frstRegstId = '';
        this.frstRgsrDttm = '';
        this.lastChprId = '';
        this.lastChgDttm = '';

    }

    public searchValid = {
        vhclMnurCd : [ValidUtil.maxLength(4)],
        vhclMdlCd : [ValidUtil.maxLength(9)],
        vhclMdlNm : [ValidUtil.byteMax(255)]
    };

    public registerValid = {
        vhclMnurCd : [ValidUtil.required, ValidUtil.minLength(4), ValidUtil.maxLength(4)],
        vhclMdlCd : [ValidUtil.required, ValidUtil.minLength(9), ValidUtil.maxLength(9)],
        vhclMdlNm : [ValidUtil.required, ValidUtil.byteMax(255)]
    }; 
}
