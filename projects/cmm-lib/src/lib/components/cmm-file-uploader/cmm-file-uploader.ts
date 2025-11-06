import { Directive, EventEmitter, Output } from '@angular/core';
import { FileUploader, FileUploaderOptions, FileItem, ParsedResponseHeaders, FilterFunction } from 'ng2-file-upload';
import { ToastrService } from 'ngx-toastr';
import { CmmInjector } from '../../cmm-lib.module';
import { CmmLocaleService } from '../../services/cmm-locale.service';

/**
 * CmmFileUploader
 *
 * Jeong SeungJin
 */
@Directive()
export class CmmFileUploader extends FileUploader {
  isSingle: boolean;
  @Output() public evtErrorItem = new EventEmitter<any>();
  @Output() public evtRemoveItem = new EventEmitter<FileItem>();
  @Output() public evtBeforeUploadItem = new EventEmitter<void>();
  @Output() public evtSuccessItem = new EventEmitter<any>();

  constructor(
    options: FileUploaderOptions,
    isSingle: boolean
  ) {
    super(options);
    this.isSingle = isSingle;
  }
  
  // public override removeFromQueue(value: any): void {
  //   super.removeFromQueue(value);
  //   this.evtRemoveItem.emit(value);
  // }

  public override onSuccessItem(item, response: string, status: number, headers: ParsedResponseHeaders): any {
    const res = JSON.parse(response);
    if (res['result'] === undefined && res['resultMsg'] === 'logoutSuccess') {
      throw new Error('DOLOGOUT');
    }
    const uploadedFilesObj: Array<number> = new Array<number>();
    const tempAtchFileId = res.result['tempAtchFileId'] as number;
    item.tempAtchFileId = tempAtchFileId;
    super.onSuccessItem(item, response, status, headers);
    uploadedFilesObj.push(tempAtchFileId);
    const successResult: any = { item, response, status, headers, uploadedFilesObj };
    this.evtSuccessItem.emit(successResult);
    return successResult;
  }

  public override onErrorItem(item: FileItem, response: string, status: number, headers: ParsedResponseHeaders): any {
    this.evtErrorItem.emit(status);
    if (status === 907) {
      throw new Error('msg.00515'); // 로그인 후에 이용 가능합니다.
    } else {
      throw new Error('msg.00018'); // 서버에서 오류가 발생하였습니다. 관리자에게 문의하십시오.
    }
  }

  public override onBeforeUploadItem(fileItem: FileItem): any {
    this.evtBeforeUploadItem.emit();
    return { fileItem };
  }

  public onBeforeUpload(): void {
    this.evtBeforeUploadItem.emit();
  }



  public override addToQueue(files: File[], options: FileUploaderOptions, filters?: string | []): void {
    const copyAllowedFileType = options.allowedFileType;
    if (!this.isFileVaild(files, options)) {
      return;
    }
    const copyFiles: File[] = Object.assign({}, files);
    copyFiles.length = files.length;
    if (this.isSingle) {
      console.log('clearQueue');
      super.clearQueue();
    }
    console.log('addToQueue');
    // files = copyFiles;
    // super.addToQueue(copyFiles, options, filters);

    // TODO: 차이점 모르겠음, files 사용시 탐색버튼 클릭시 remove만 함

    // files = JSON.parse(JSON.stringify(copyFiles));
    // super.addToQueue(copyFiles, options, filters);

    const dataTransfer = new DataTransfer();
    Array.from(copyFiles).forEach((file) => {
      dataTransfer.items.add(file);
    });

    const newImgFiles = dataTransfer.files;
    // files = newImgFiles.files[0];
    // files.push(newImgFiles.item[0]);
    console.log(files + ' / ' + newImgFiles);
    // options.removeAfterUpload = true;
    super.addToQueue(files, options, filters);
    options.allowedFileType = copyAllowedFileType;
  }

  private isFileVaild(files: File[], options: FileUploaderOptions) {
    const toastr = <ToastrService>CmmInjector.get(ToastrService);
    const localeService = <CmmLocaleService>CmmInjector.get(CmmLocaleService);

    const optMaxFileSize = options.maxFileSize;
    const disAllowedFileExt: Array<string> = ['jsp', 'asp', 'php', 'cgi', 'sql', 'reg', 'exe'];

    for (const e of files) {
      const fileExt = e.name.slice(e.name.lastIndexOf('.') + 1).toLowerCase();
      if (disAllowedFileExt.indexOf(fileExt) >= 0) {
        const msg = localeService.messageformat('msg.00560', [fileExt]);
        toastr.warning(msg); // `허용되지 않는 확장자입니다.(${fileExt})`);
        return false;
      }
    }
    if (options.allowedFileType && options.allowedFileType.length > 0) {
      for (const e of files) {
        const fileExt = e.name.slice(e.name.lastIndexOf('.') + 1).toLowerCase();
        if (options.allowedFileType.indexOf(fileExt) === -1) {
          const msg = localeService.messageformat('msg.00560', [fileExt]);
          toastr.warning(msg);
          // toastr.warning(`허용되지 않는 확장자입니다.(${fileExt})`);
          // isKeepGo = false;
          return false;
        }
      }
      options.allowedFileType = undefined;
    }
    if (optMaxFileSize) {
      for (const e of files) {
        if (optMaxFileSize < e.size) {
          const param1 = `${optMaxFileSize / 1024 / 1024} MB`;
          const msg = localeService.messageformat('msg.00561', [param1]);
          toastr.warning(msg);
          // toastr.warning(`허용되는 최대 용량을 넘었습니다.(${optMaxFileSize/1024/1024} MB)`);
          return false;
        }
      }
    }

    return true;
  }
}
