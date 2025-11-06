export class FileVo {
    /** 첨부파일ID */
    public atchFileId: string;
    /** 파일순번 */
    public atchFileSrno: number;
    /** 시스템 파일이름 */
    public saveFileNm: string;
    /** 파일 실제이름 */
    public srbkFileNm: string;
    /** 파일사이즈 */
    public fileSize:number;
    /** 파일사이즈 */
    // public fSize:number;
    /** 입력일시 */
    public inptDt: string;
    /** 변경일시 */
    public chgDt: string;
    /** 진행상태 */
    public procStat: string;
    /** 진행률 */
    public procRate: number;

    constructor(){
      this.atchFileId = '';
      this.atchFileSrno = 0;
      this.saveFileNm = '';
      this.srbkFileNm = '';
      this.fileSize = 0;
      this.inptDt = '';
      this.chgDt = '';

      this.procStat = 'ready';
      this.procRate = 0;
    }
  }
