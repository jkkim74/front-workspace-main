import { DefaultVo } from 'cmm-lib';
import { ValidUtil } from 'cmm-lib';

/**
 * 결재조직 Vo
 *
 * Jeong SeungJin
 */
export class OgaAprvOrgnVo extends DefaultVo{
  /** Code d'organisme !==기관코드==! */
  public ittCd: string;
  /** Nom de l'organisme !==기관명==! */
  public ittNm: string;
  /** Code du service !==조직코드==! */
  public orgnCd: string;
  /** Nom du bureau !==조직명==! */
  public orgnNm: string;
  /** Code de service supérieur !==상위부서코드==! */
  public uprDeptCd: string;
  /** Code de service de la catégorie supérieure !==차상위부서코드==! */
  public hsrkDeptCd: string;
  /** ID d'utilisateur !==사용자ID==! */
  public userId: string;
  /** Nom d'utilisateur !==사용자명==! */
  public userNm: string;
  /** Ordre du service !==부서순서==! */
  public deptOrdr: string;
  /** ID de l'approbation !==결재ID==! */
  public aprvId: string;
  /** Niveau d'approbation O/N !==결재선여부==! */
  public aplnYn: string;
  /** Nœud parent  !==조직도 부모Node==! */
  public pNode: string;
  /** Nœud enfant !==조직도 자식Node==! */
  public cNode: string;
  /** Nom du Nœud !==조직도 노드명==! */
  public name: string;

  constructor(){
    super();
    this.ittCd = '';
    this.ittNm = '';
    this.orgnCd = '';
    this.orgnNm = '';
    this.uprDeptCd = '';
    this.hsrkDeptCd = '';
    this.userId = '';
    this.userNm = '';
    this.deptOrdr = '';
    this.aprvId = '';
    this.aplnYn = 'N';
    this.pNode = '';
    this.cNode = '';
    this.name = '';
  }

  public searchValid = {

  };

  public inputValid = {

  };

}
