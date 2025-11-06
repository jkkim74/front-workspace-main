import { Injectable } from '@angular/core';
import { CmmGatewayService } from '../services/cmm-gateway.service';
import { CmmGatewayServiceArp } from './cmm-gatewayArp.service';

@Injectable({
  providedIn: 'root'
})
export class CmmFileService {

  constructor(
    public cmmGateway: CmmGatewayService,
    public cmmGatewayArp: CmmGatewayServiceArp,
  ) { }
  
  /**
   * 첨부파일 조회
   * @param atchFileId 
   * @returns 
   */
  public selectFiles(atchFileId: string){
    return this.cmmGateway.get(`com/file/selectAtchFileList.do?atchFileId=${atchFileId}`);
  }

  /**
   * 첨부파일 조회(비로그인)
   * @param atchFileId 
   * @returns 
   */
   public selectFilesEx(atchFileId: string){
    return this.cmmGateway.get(`com/file/selectAtchFileList_ex.do?atchFileId=${atchFileId}`);
  }

  /**
   * 화면별 매뉴얼 조회
   * @param sysScrnId 
   * @returns 
   */
   public selectManlFile(sysScrnId: string){
    return this.cmmGateway.get(`com/selectManlFile_ex.do?scrnId=${sysScrnId}`);
  }

  /**
   * 이미지파일 조회
   * @param atchFileId 
   * @returns 
   */
  public imgView(atchFileId: string, atchFileSrno: string){
    return this.cmmGateway.get(`com/file/imgView.do?atchFileId=${atchFileId}&atchFileSrno=${atchFileSrno}`, {responseType: 'blob'});
  }

  /**
   * 임시 이미지파일 조회
   * @param atchFileId 
   * @returns 
   */
  public tempImgView(tempAtchFileId: string) {
    return this.cmmGateway.get(`com/file/tempImgView.do?tempAtchFileId=${tempAtchFileId}`, { responseType: 'blob' });
  }

  /**
   * 파일 다운로드
   * @param atchFileId 
   * @returns 
   */
   public download(atchFileId: string, atchFileSrno: string){
    const searchInfo: any = {};
    searchInfo.fileInfo = {'atchFileId':atchFileId, 'atchFileSrno':atchFileSrno};
    return this.cmmGateway.filedown('com/file/downloadAtchFile.do', searchInfo);
  }

  /**
   * 파일 다운로드(공개파일)
   * @param atchFileId 
   * @returns 
   */
   public downloadEx(atchFileId: string, atchFileSrno: string){
    const searchInfo: any = {};
    searchInfo.fileInfo = {'atchFileId':atchFileId, 'atchFileSrno':atchFileSrno};
    return this.cmmGateway.filedown('com/file/downloadAtchFile_ex.do', searchInfo);
  }

  //////////////////////////////////////// ARP /////////////////////////////////////////////

  /**
 * 첨부파일 조회
 * @param atchFileId 
 * @returns 
 */
  public selectFilesArp(atchFileId: string) {
    return this.cmmGatewayArp.get(`com/file/selectAtchFileListArp.do?atchFileId=${atchFileId}`);
  }

  /**
   * 첨부파일 조회(비로그인)
   * @param atchFileId 
   * @returns 
   */
  public selectFilesArpEx(atchFileId: string) {
    return this.cmmGatewayArp.get(`com/file/selectAtchFileListArp_ex.do?atchFileId=${atchFileId}`);
  }

  /**
   * 화면별 매뉴얼 조회
   * @param sysScrnId 
   * @returns 
   */
  public selectManlFileArp(sysScrnId: string) {
    return this.cmmGatewayArp.get(`com/selectManlFileArp_ex.do?scrnId=${sysScrnId}`);
  }

  /**
   * 이미지파일 조회
   * @param atchFileId 
   * @returns 
   */
  public imgViewArp(atchFileId: string, atchFileSrno: string) {
    return this.cmmGatewayArp.get(`com/file/imgViewArp.do?atchFileId=${atchFileId}&atchFileSrno=${atchFileSrno}`, { responseType: 'blob' });
  }

  /**
   * 임시 이미지파일 조회
   * @param atchFileId 
   * @returns 
   */
  public tempImgViewArp(tempAtchFileId: string) {
    return this.cmmGatewayArp.get(`com/file/tempImgViewArp.do?tempAtchFileId=${tempAtchFileId}`, { responseType: 'blob' });
  }

  /**
   * 파일 다운로드
   * @param atchFileId 
   * @returns 
   */
  public downloadArp(atchFileId: string, atchFileSrno: string) {
    const searchInfo: any = {};
    searchInfo.fileInfo = { 'atchFileId': atchFileId, 'atchFileSrno': atchFileSrno };
    return this.cmmGatewayArp.filedown('com/file/downloadAtchFileArp.do', searchInfo);
  }

  /**
   * 파일 다운로드(공개파일)
   * @param atchFileId 
   * @returns 
   */
  public downloadArpEx(atchFileId: string, atchFileSrno: string) {
    const searchInfo: any = {};
    searchInfo.fileInfo = { 'atchFileId': atchFileId, 'atchFileSrno': atchFileSrno };
    return this.cmmGatewayArp.filedown('com/file/downloadAtchFileArp_ex.do', searchInfo);
  }
}
