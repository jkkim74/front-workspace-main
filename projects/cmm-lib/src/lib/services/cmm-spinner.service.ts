import { Injectable, EventEmitter } from '@angular/core';
import { ProgressInf } from '../model/progress-inf';

@Injectable({
  providedIn: 'root'
})
export class CmmSpinnerService {

  /** Spinner 요청건수 */
  public asyncCounter = 0;
  /** Spinner 상태 */
  private _loading$: EventEmitter<boolean> = new EventEmitter();
  /** ProgressBar 상태 */
  public progState: EventEmitter<ProgressInf> = new EventEmitter();

  constructor() {
    this._loading$.emit(false);
  }

  /** Spinner 상태 조회 */
  public getLoading$() {
    return this._loading$;
  }

  /**
   * Spinner 요청
   */
  public start() {
    if(this.asyncCounter === 0) { // 기 진행중인 Spinner가 없는 경우
      this._loading$.emit(true); // Spinner 시작
    }
    this.asyncCounter++;
  }

  /**
   * Spinner 종료
   */
  public stop() {
    if(this.asyncCounter > 0) { // 기 진행중인 Spinner가 있는 경우
      this.asyncCounter--;
      if(this.asyncCounter === 0) { // Spinner 요청건이 모두 완료된 경우
        this._loading$.emit(false); // Spinner 종료
        this.progState.emit({label: '', val: 0});
      }
    }
  }

  /**
   * Spinner 완전종료 : 에러발생시 spinner완전 종료
   */
  public errorStop() {
    this.asyncCounter = 0;
    this._loading$.emit(false); // Spinner 종료
  }

  /**
   * ProgressBar 설정
   */
  public progress(prog: ProgressInf){
    this.progState.emit(prog);
  }

}
