import { DefaultVo } from 'cmm-lib';

/**
 * Nombre de listes d'écran principal
 * !==메인화면 목록 카운트==!
 *
 * Jeong SeungJin
 */
export class ComMainCntVo extends DefaultVo {

  /** ID utilisateur !==사용자ID==! */
  public userId: string;
  /** En attente d'approbation  !== 결재대기 ==! */
  public aprvWtngCnt: number;
  /** Processus de paiement !== 결재진행 ==! */
  public aprvPrgsCnt: number;
  /** Demande de paiement !== 결재요청 ==! */
  public aprvRqstCnt: number;
  /** Mon faire !== 나의할일 ==! */
  public todoCnt: number;
  /** Horaire !== 스케쥴 ==! */
  public scdlCnt: number;
  /** Notification !== 알림 ==! */
  public ntcCnt: number;
  /** Réception de l'e-mail/du SMS !== 메일/SMS수신 ==! */
  public rcpnCnt: number;

  constructor(){
    super();

    this.userId = '';
    this.aprvWtngCnt = 0;
    this.aprvPrgsCnt = 0;
    this.aprvRqstCnt = 0;
    this.todoCnt = 0;
    this.scdlCnt = 0;
    this.ntcCnt = 0;
    this.rcpnCnt = 0;
  }
}
