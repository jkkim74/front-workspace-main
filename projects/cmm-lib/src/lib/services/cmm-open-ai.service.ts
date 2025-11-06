import { Injectable } from '@angular/core';
import { Configuration, OpenAIApi } from 'openai';
import { LocaleConstants } from '../utils/LocaleConstants';
import { CmmSpinnerService } from '../services/cmm-spinner.service';
import { ArrayUtil } from '../utils/ArrayUtil';

@Injectable({
  providedIn: 'root'
})
export class CmmOpenAiService {
  
  private configuration = new Configuration({
    apiKey: LocaleConstants.OPEN_AI_API_KEY
  });

  private openai = new OpenAIApi(this.configuration);

  private chatMessage: Array<any> = [];

  constructor(
    private spinner: CmmSpinnerService
  ) {
    
  }

  /**
   * post Request
   */
  public async requestText(promptQuery: any): Promise<any> {
    this.spinner.start();

    const rquestVo: any = {
      model: 'text-davinci-003',
      prompt: promptQuery,
      temperature: 0,
      max_tokens: 2500
    };
    const options = {
      timeout: 180000,
      /*headers: {
        "Example-Header": "example",
      }*/
    };
    const resultResponse = await this.openai.createCompletion(rquestVo, options);
    this.spinner.stop();
    if(resultResponse && resultResponse.data.choices.length > 0){
      return resultResponse.data.choices[0].text;
    }else{
      return '';
    }
  }

  public initChat(){
    this.chatMessage = [];
  }
  public async requestChat(promptQuery: any, role: string='helpful assistant'): Promise<any> {
    if(ArrayUtil.isEmpty(this.chatMessage)){
      this.chatMessage.push({role: 'system', content: `You are a ${role}.`});
    }
    this.chatMessage.push({role: 'user', content: promptQuery});

    this.spinner.start();
    const rquestVo: any = {
      model: 'gpt-3.5-turbo', 
      temperature: 0,
      max_tokens: 2500,
      messages: this.chatMessage
    };
    const options = {
      timeout: 180000,
      /*headers: {
        "Example-Header": "example",
      }*/
    };
    const resultResponse = await this.openai.createChatCompletion(rquestVo, options);
    this.spinner.stop();
    if(resultResponse && resultResponse.data.choices.length > 0){
      const resMessage = resultResponse.data.choices[0].message!.content;
      this.chatMessage.push({role: 'assistant', content: resMessage});
      return resMessage;
    }else{
      return '';
    }
  }

}
