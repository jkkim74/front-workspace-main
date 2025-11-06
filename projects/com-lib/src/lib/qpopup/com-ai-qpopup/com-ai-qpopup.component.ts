import { Component, OnInit, AfterViewInit, OnDestroy, ElementRef, ChangeDetectorRef } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';

import { DefaultVo } from 'cmm-lib';
import { CmmVoiceRecognitionService } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { FormUtil } from 'cmm-lib';
import { CmmLocaleService } from 'cmm-lib';
import { ComOpenAiService } from '../../services/com-open-ai.service';

/**
 * openAi chatGPT
 *
 * Jeong SeungJin
 */
@Component({
  selector: 'com-ai-qpopup',
  templateUrl: './com-ai-qpopup.component.html',
  styleUrls: ['./com-ai-qpopup.component.css']
})
export class ComAiQpopupComponent implements OnInit, AfterViewInit, OnDestroy {
  public title = 'AI: ChatGPT';
  public scrnId = '';
  public bodyState = 'down';
  public popupWidth = '';
  private formUtil: FormUtil;

  public searchForm!: FormGroup;
  public searchVo: DefaultVo = new DefaultVo();

  public chatList: Array<any> = [];
  public isUserSpeaking: boolean = false;

  constructor(
    private toastr: ToastrService,
    private localeService: CmmLocaleService,
    private modalService: BsModalService,
    private comOpenAiService: ComOpenAiService,
    private voiceRecognition: CmmVoiceRecognitionService,
    private bsModalRef: BsModalRef,
    private cdr: ChangeDetectorRef,
    private elRef: ElementRef,
  ) {
    this.formUtil = new FormUtil(toastr, localeService, modalService);
  }

  /**
   * Screen Initialize
   */
  ngOnInit() {
    this.searchForm = this.formUtil.getFormGroup(this.searchVo);
    this.scrnId = this.elRef.nativeElement.tagName.toUpperCase();

    console.log('quickInit', this.voiceRecognition.isStoppedSpeechRecog, this.voiceRecognition.recognition?.isActive);
    this.isUserSpeaking = !this.voiceRecognition.isStoppedSpeechRecog;
    this.voiceRecognition.speakingPaused.subscribe(e => {
      if(e === 'START'){
        this.isUserSpeaking = true;
      }else{
        this.isUserSpeaking = false;
      }
    });

    this.voiceRecognition.speechInput().subscribe(input => {
      this.searchVo.searchKeyword = input;
    });
  }

  ngAfterViewInit() {
    this.click_Reset();
  }

  ngOnDestroy(){
    if(this.bsModalRef.content){
      this.bsModalRef.content.closePopup = this.scrnId;
    }
  }

  /**
   * Search Form Initialize
   */
  public click_Reset(){
    this.searchVo.searchKeyword = '';
    this.voiceRecognition.text = '';
  }

  /**
   * Search Button Click event
   */
  public click_Search(){
    const query = this.searchVo.searchKeyword;
    if(StringUtil.isBlank(query)){
      return;
    }
    this.comOpenAiService.requestChatGPT(query).then((res: any) => {
      res = res.replace(/\n{2}/g, '\n');
      if(res.indexOf('\n') === 0) {
        res = res.replace(/\n+/, '');
      }
      this.chatList = [{
        query: query,
        response: res
      }, ...this.chatList];

      this.click_Reset();
    });
    
  }

  /**
   * Body Area open / close
   */
  public click_changeBody(upDown: string){
    const modalContents: HTMLElement|null = document.querySelector('div.modal-content');
    if(upDown === 'down'){
      this.bodyState = 'up';
      modalContents!.style.width = '150px';
    }else{ // down
      this.bodyState = 'down';
      modalContents!.style.width = '';
      this.cdr.detectChanges();
    }
  }

  /**
   * Close popup
   */
  public click_Close(event: any){
    this.comOpenAiService.initChat();
    this.bsModalRef.hide();
  }

  public voiceTurn() {
    this.isUserSpeaking = !this.isUserSpeaking;
    if(this.isUserSpeaking){
      this.voiceRecognition.init();
      this.voiceRecognition.start();
    }else{
      this.voiceRecognition.stop();
    }
  }

}
