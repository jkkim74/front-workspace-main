import { Injectable } from '@angular/core';
import { CmmOpenAiService } from 'cmm-lib';

@Injectable({
  providedIn: 'root'
})
export class ComOpenAiService {

  constructor(public cmmOpenAi: CmmOpenAiService) { }

  public requestText(query: string){
    return this.cmmOpenAi.requestText(query);
  }

  public initChat(){
    this.cmmOpenAi.initChat();
  }

  public requestChatGPT(query: string, role: string = 'customs officer'){
    return this.cmmOpenAi.requestChat(query, role);
  }
}
