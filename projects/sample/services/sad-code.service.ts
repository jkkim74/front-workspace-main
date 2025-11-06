import { Injectable } from '@angular/core';
import { CmmGatewayService } from 'cmm-lib';
import { ArrayUtil } from 'cmm-lib';
import { StringUtil } from 'cmm-lib';
import { SadVo } from '../model/sad-vo';
import { ItemVo } from '../model/item-vo';
import { ModelVo } from '../model/model-vo';

@Injectable({
  providedIn: 'root'
})
export class SadCodeService {

  public codeList: Map<string, any> = new Map<string, any>();

  // 여부코드
  private ynCd = [
    {item: 'Y', itemNm: 'Yes'},
    {item: 'N', itemNm: 'No'}
  ];

  // 신고유형코드
  private dclrTpCd = [
    {item: 'EX1', itemNm: '완전수출신고'},
    {item: 'EX2', itemNm: '임시수출신고'},
    {item: 'EX3', itemNm: '재수출신고'},
    {item: 'EX8', itemNm: '공동체트랜짓신고'},
    {item: 'EX9', itemNm: '잠정수출신고'},
    {item: 'IM4', itemNm: '수입신고'},
    {item: 'IM5', itemNm: '임시수입신고'},
    {item: 'IM6', itemNm: '재수입신고'},
    {item: 'IM7', itemNm: '보세구역반입신고'},
    {item: 'IM8', itemNm: '트랜짓신고'},
    {item: 'IM9', itemNm: '즉시반출신고'},
    {item: 'DS1', itemNm: '간이수출신고'},
    {item: 'DS4', itemNm: '간이수입신고'},
    {item: 'DS8', itemNm: '간이트랜짓신고'},
    {item: 'LO1', itemNm: '수출과세신고'},
    {item: 'LO4', itemNm: '수입과세신고'}
  ];

  // 통관계획코드
  private planCd = [
    {item: 'PAD', itemNm: 'Pre Arrival Declaration'},
    {item: 'PMD', itemNm: 'Post-Manifest Declaration'},
    {item: 'EWD', itemNm: 'Ex Warehouse Declaration'},
    {item: 'PBD', itemNm: 'Passenger Baggage Declaration'},
    {item: 'UOP', itemNm: 'Use for Other Purpose'},
    {item: 'EXD', itemNm: 'Export Declaration'},
    {item: 'DED', itemNm: 'Post-Direct Exit Declaration'},
    {item: 'TPD', itemNm: 'Transit by Pipeline Declaration'},
    {item: 'PPR', itemNm: 'Product Processing Report'},
    {item: 'LOD', itemNm: '과세신고서'}
  ];

  // SAD신고서유형코드
  private sadTpCd = [
    {item: 'G', itemNm: '확정신고(General)'},
    {item: 'p', itemNm: '잠정신고(Provisional)'}
  ];

  // 목적지 지역코드
  private destRegnCd = [
    {item: 'SU', itemNm: 'SUD'},
    {item: '1', itemNm: 'DOUALA'},
    {item: 'CE', itemNm: 'CENTRE'},
    {item: 'LT', itemNm: 'LITTORAL'},
    {item: 'SW', itemNm: 'SUD-OUEST'},
    {item: 'NW', itemNm: 'NORD-OUEST'},
    {item: 'ES', itemNm: 'EST'},
    {item: 'AD', itemNm: 'ADAMAOUA'},
    {item: 'EN', itemNm: 'EXTREME-NORD'},
    {item: 'OU', itemNm: 'OUEST'},
    {item: 'NO', itemNm: 'NORD'}
  ];

  // 인도조건코드
  private deliveryCondCd = [
    {item: 'CFR', itemNm: 'Co?t et fret'},
    {item: 'CPT', itemNm: 'Port pay? jusqu\'?'},
    {item: 'DAF', itemNm: 'Rendu fronti?re'},
    {item: 'DDP', itemNm: 'Rendu droits acquitt?s'},
    {item: 'DDU', itemNm: 'Rendu droits non acquitt?s'},
    {item: 'EXW', itemNm: 'A l\'usine'},
    {item: 'FAS', itemNm: 'Franco le long du navire'},
    {item: 'DEQ', itemNm: 'Rendu ? quai (droits acquitt?s)'},
    {item: 'DES', itemNm: 'Rendu le long du navire'},
    {item: 'FCA', itemNm: 'Franco transporteur'},
    {item: 'CAF', itemNm: 'Co?t, Assurance et Fret'},
    {item: 'CIP', itemNm: 'Port pay?,assurance comprise jusqu\''},
    {item: 'FOB', itemNm: 'Franco ? Bord'}
  ];

  // 통화단위
  private unitCd = [
    {item: 'CFA', itemNm: 'Central African Franc'},
    {item: 'USD', itemNm: 'United States dollar'}
  ];

  // 지불방법코드
  private payMethodCd = [
    {item: '01', itemNm: '현금(Comptant)'},
    {item: '02', itemNm: '선납금지불(paiements anticipés)'},
    {item: '03', itemNm: '후불납부(Deferred payment)'},
    {item: '99', itemNm: '기타(Autres)'}
  ];

  // 은행코드
  private bankCd = [
    {item: '0000', itemNm: 'B.E.A.C.(Bque Etats Afriq. Centrale'},
    {item: '0001', itemNm: 'TRESOR'},
    {item: '0004', itemNm: 'B.I.C.E.C (Bque Int Cce Epg Cr?dit)'},
    {item: '0005', itemNm: 'S.G.B.C (St? G?n Bque Cameroun )'},
    {item: '0006', itemNm: 'CITIBANK N.A.'},
    {item: '0008', itemNm: 'C.F.C.(Cr?dit Foncier du Cameroun)'},
    {item: '0009', itemNm: 'BOBO LOGISTIQUE INTERN.'},
    {item: '0010', itemNm: 'U.B.C. (Union Bank of Cameroon)'},
    {item: '0011', itemNm: 'SOCOPAO'},
    {item: '0012', itemNm: 'STANDARD BANK'},
    {item: '0013', itemNm: 'DAEWOO CORPORATION CAMEROUN'},
    {item: '0014', itemNm: 'C.B.C.(Commercial Bank of Cameroon)'},
    {item: '0015', itemNm: 'ECOBANK S.A.'},
    {item: '0016', itemNm: 'Afriland First Bank'},
    {item: '0017', itemNm: 'CHANAS ASSURANCES'},
    {item: '0018', itemNm: 'C.L.C.(Cr?dit Lyonnais Cameroun)'},
    {item: '0019', itemNm: 'BGFIBANK CAMEROUN SA'},
    {item: '0023', itemNm: 'AMITY BANK CAMEROON S.A.'},
    {item: '0034', itemNm: 'SG SUSTAINABLE OILS CAM.LTD'},
    {item: '0050', itemNm: 'BC-PME'},
    {item: '011', itemNm: 'AMBASSADE DE CHINE'},
    {item: '012', itemNm: 'EAGLE CAMEROON'},
    {item: '013', itemNm: 'GLENCORE AXPLORAT. CAM'},
    {item: '014', itemNm: 'GETMA CAMEROUN'},
    {item: '020', itemNm: 'BOBO LOGISTIQUE INTERNAT.'},
    {item: '0823', itemNm: 'BANQUE ATLANTIQUE CAMEROUN'},
    {item: '0832', itemNm: 'H.C.B.(Highland Corporation Bank SA'},
    {item: '0833', itemNm: 'N F C (National Financial Credit)'},
    {item: '0850', itemNm: 'COFFRAC(Compagnie Financi?re Camer.'},
    {item: '0851', itemNm: 'FAGACE (Fonds Afr Garant Coop Eco)'},
    {item: '0852', itemNm: 'UBA (UNITED BANK FOR AFRICA CAM.)'},
    {item: '834', itemNm: 'ALPHA ASSURANCES'},
    {item: '900', itemNm: 'DOUANES_TRANSFERT'},
    {item: '990', itemNm: 'Caution COTCO'},
    {item: '991', itemNm: 'Organisation Internationale'},
    {item: '992', itemNm: 'SCDP'},
    {item: '993', itemNm: 'ADMINISTRATION PUBLIQUE'}
  ];

  // 은행지점코드
  private bankBranchCd = [
    {item: '000010', itemNm: 'BEAC AGENCE DE YAOUNDE', bankCd: '0000'},
    {item: '000020', itemNm: 'BEAC AGENCE DE DOUALA', bankCd: '0000'},
    {item: '000030', itemNm: 'BEAC AGENCE DE GAROUA', bankCd: '0000'},
    {item: '000040', itemNm: 'BEAC AGENCE DE BAFOUSSAM', bankCd: '0000'},
    {item: '000050', itemNm: 'BEAC AGENCE DE NKONGSAMBA', bankCd: '0000'},
    {item: '000060', itemNm: 'BEAC AGENCE DE LIMBE', bankCd: '0000'},
    {item: '000110', itemNm: 'BONANJO TRESOR', bankCd: '0001'},
    {item: '000410', itemNm: 'BICEC Agence de Bonanjo', bankCd: '0004'},
    {item: '000411', itemNm: 'BICEC Agence de Bali', bankCd: '0004'},
    {item: '000412', itemNm: 'BICEC Agence de New-Bell', bankCd: '0004'},
    {item: '000413', itemNm: 'BICEC Agence Akwa', bankCd: '0004'},
    {item: '000414', itemNm: 'BICEC Agence Ndokoti', bankCd: '0004'},
    {item: '000415', itemNm: 'BICEC Agence de LIMBE', bankCd: '0004'},
    {item: '000510', itemNm: 'SGBC Bonanjo', bankCd: '0005'},
    {item: '000511', itemNm: 'SGBC Agence Akwa', bankCd: '0005'},
    {item: '000512', itemNm: 'SGBC New-Bell', bankCd: '0005'},
    {item: '000513', itemNm: 'SGBC Agence Bali', bankCd: '0005'},
    {item: '000514', itemNm: 'SGBC Agence Bonab?ri', bankCd: '0005'},
    {item: '000610', itemNm: 'CITIBANK Agence Bonanjo', bankCd: '0006'},
    {item: '000810', itemNm: 'C.F.C. Agence de Douala', bankCd: '0008'},
    {item: '000820', itemNm: 'C.F.C. Agence de Yaound?', bankCd: '0008'},
    {item: '0009', itemNm: 'BOBO LOGISTIQUE INTERN.', bankCd: '0009'},
    {item: '001', itemNm: 'TRANSCO INTERNATIONAL', bankCd: 'M029400000528Q'},
    {item: '001', itemNm: 'STC', bankCd: 'M089900009183X'},
    {item: '001', itemNm: 'Agence 990', bankCd: '990'},
    {item: '001', itemNm: 'Agence 991', bankCd: '991'},
    {item: '001', itemNm: 'AGENCE 834', bankCd: '834'},
    {item: '001', itemNm: 'Agence de Douala', bankCd: '0851'},
    {item: '001010', itemNm: 'UBC Agence de Douala', bankCd: '0010'},
    {item: '001210', itemNm: 'Standard Bank Agence Douala', bankCd: '0012'},
    {item: '0013', itemNm: 'DAEWOO INTERNAT.CORPORATION CAM.', bankCd: '0013'},
    {item: '001410', itemNm: 'CBC Agence de Douala', bankCd: '0014'},
    {item: '001420', itemNm: 'C.B.C Agence de Yaound?', bankCd: '0014'},
    {item: '001510', itemNm: 'ECOBANK Agence de Douala', bankCd: '0015'},
    {item: '001610', itemNm: 'A.First Bank Agence de Douala', bankCd: '0016'},
    {item: '00171', itemNm: 'DOUALA - BONANJO', bankCd: '0017'},
    {item: '00172', itemNm: 'AGENCE YAOUNDE', bankCd: '0017'},
    {item: '001810', itemNm: 'C.L.C. Agence de Bonanjo', bankCd: '0018'},
    {item: '001811', itemNm: 'C.L.C. Agence Akwa', bankCd: '0018'},
    {item: '001812', itemNm: 'C.L.C Agence de New-Bell', bankCd: '0018'},
    {item: '002310', itemNm: 'AMITY BONANJO', bankCd: '0023'},
    {item: '002320', itemNm: 'AMITY LIMBE', bankCd: '0023'},
    {item: '00993', itemNm: 'AGENCE DE DOUALA', bankCd: '993'},
    {item: '011', itemNm: 'AMBASSADE DE CHINE', bankCd: '011'},
    {item: '012', itemNm: 'EAGLE CAMEROON', bankCd: '012'},
    {item: '013', itemNm: 'GLENCORE EXPL. CAM. LTD', bankCd: '013'},
    {item: '014', itemNm: 'GETMA CAMEROUN', bankCd: '014'},
    {item: '020', itemNm: 'BOBO LOGISTIQUE INTERNAT', bankCd: '020'},
    {item: '082310', itemNm: 'BANQUE ATLANTIQUE BONANJO', bankCd: '0823'},
    {item: '082320', itemNm: 'BANQUE ATLANTIQUE LIMBE', bankCd: '0823'},
    {item: '083310', itemNm: 'NFC AGENCE DE DOUALA', bankCd: '0833'},
    {item: '085201', itemNm: 'AKWA LIBERTE', bankCd: '0852'},
    {item: '085203', itemNm: 'BAFOUSSAM', bankCd: '0852'},
    {item: '085204', itemNm: 'BAMENDA', bankCd: '0852'},
    {item: '085205', itemNm: 'MARCHE CENTRAL', bankCd: '0852'},
    {item: '085206', itemNm: 'TSINGA YAOUNDE', bankCd: '0852'},
    {item: '10', itemNm: 'BGFIBANK Agence DIAMAND', bankCd: '0019'},
    {item: '9001', itemNm: 'DOUALA PORT III', bankCd: '900'},
    {item: '99201', itemNm: 'SCDP CONSOMMATION LOCALE', bankCd: '992'}
  ];

  // 담보분류유형코드
  private securityTpCd = [
    {item: 'A', itemNm: '개별담보'},
    {item: 'B', itemNm: '포괄담보'}
  ];

  // 거래조건1코드
  private trans1Cd = [
    {item: '1', itemNm: 'Achat, vente ferme'},
    {item: '2', itemNm: 'Pr?t ? titre on?reux,locat?,leasing'},
    {item: '3', itemNm: 'Op?rat? en vue d\'un travail ? fa?on'},
    {item: '4', itemNm: 'Op?ration en suite travail ? fa?on'},
    {item: '5', itemNm: 'Echge m/ses pour fabricat? cordon.'},
    {item: '6', itemNm: 'Transact? sans contre partie'},
    {item: '7', itemNm: 'Envoi en retour enreg.code 10&20'},
    {item: '8', itemNm: 'Echange standard'},
    {item: '9', itemNm: 'Autres op?rations'}
  ];

  // 거래조건2코드
  private trans2Cd = [
    {item: '0', itemNm: 'CONTENEUR VIDE', trans1Cd: '9'},
    {item: '1', itemNm: 'Vente/achat comptant', trans1Cd: '1'},
    {item: '1', itemNm: 'Marchandises entr?es en entrep?t', trans1Cd: '6'},
    {item: '1', itemNm: 'Protection militaire', trans1Cd: '5'},
    {item: '1', itemNm: 'R?paration,maintenance exclues', trans1Cd: '4'},
    {item: '1', itemNm: 'Location', trans1Cd: '2'},
    {item: '1', itemNm: 'Autres', trans1Cd: '9'},
    {item: '1', itemNm: 'Avec paiement', trans1Cd: '8'},
    {item: '1', itemNm: 'Marchandises de paiement', trans1Cd: '7'},
    {item: '2', itemNm: 'CONTENEUR 20 PIEDS', trans1Cd: '9'},
    {item: '2', itemNm: 'Protection civile', trans1Cd: '5'},
    {item: '2', itemNm: 'Repair & Maintenance with payment', trans1Cd: '4'},
    {item: '2', itemNm: 'Sans paiement', trans1Cd: '8'},
    {item: '2', itemNm: 'Location vente', trans1Cd: '2'},
    {item: '2', itemNm: 'Consignation', trans1Cd: '1'},
    {item: '2', itemNm: 'R?paration et maintenance payantes', trans1Cd: '3'},
    {item: '2', itemNm: 'Marchandises sans paiement', trans1Cd: '7'},
    {item: '2', itemNm: 'Dons et aides alimentaires', trans1Cd: '6'},
    {item: '3', itemNm: 'Commission', trans1Cd: '1'},
    {item: '3', itemNm: 'R?paration & Maintenance sans paym', trans1Cd: '4'},
    {item: '3', itemNm: 'Lutte contre les catastrophes', trans1Cd: '6'},
    {item: '3', itemNm: 'R?paration et maintenance sans paym', trans1Cd: '3'},
    {item: '4', itemNm: 'Suppl?ment sur vente approuv?', trans1Cd: '1'},
    {item: '4', itemNm: 'Marchandises non r?exportables', trans1Cd: '6'},
    {item: '4', itemNm: 'CONTENEUR 40 PIEDS', trans1Cd: '9'},
    {item: '5', itemNm: 'Compensation', trans1Cd: '1'},
    {item: '5', itemNm: 'Autres', trans1Cd: '6'},
    {item: '6', itemNm: 'Vente ? l\'export pour l\'etranger', trans1Cd: '1'}
  ];

  // 운송수단종류코드
  private transModCd = [
    {item: '10', itemNm: 'TRANSPORT MARITIME'},
    {item: '12', itemNm: 'WAGON SUR NAVIRE DE MER'},
    {item: '16', itemNm: 'VEHICULE ROUTIER SUR NAVIRE'},
    {item: '17', itemNm: 'REMORQUE OU S/R SUR NAVIRE'},
    {item: '18', itemNm: 'BATEAU SUR NAVIRE MARITIME'},
    {item: '20', itemNm: 'TRANSPORT PAR CHEMIN DE FER'},
    {item: '23', itemNm: 'VEHICULE ROUTIER SUR TRAIN'},
    {item: '30', itemNm: 'TRANSPORT PAR ROUTE'},
    {item: '40', itemNm: 'TRANSPORT PAR AIR'},
    {item: '50', itemNm: 'ENVOIS POSTAUX'},
    {item: '80', itemNm: 'TRANSPORT PAR NAVIGATION INTERIEURE'},
    {item: '90', itemNm: 'RESERVE'},
    {item: '60', itemNm: 'TRANSPORT MULTIMODAL'},
    {item: '70', itemNm: 'TRANSPORT PAR INSTALLATION FIXE'},
    {item: '71', itemNm: 'TRANSPORT PAR PIPELINE'}
  ];

  // 신품중고물품코드
  private markNumberNu = [
    {item: 'N', itemNm: 'New'},
    {item: 'U', itemNm: 'Used'}
  ];

  // 세관절차코드(EPC)
  private epcCd = [
    {item: '1000', itemNm: 'Exportation  d?finitive (en simple sortie)'},
    {item: '1021', itemNm: 'Exportation d?finitive: r?gul. exp temp. perfectionnement passif'},
    {item: '1022', itemNm: 'Exportation d?finitive: r?gul. exp temp s/r retour en l\'?tat'},
    {item: '1092', itemNm: 'Exportation/Exp?dition D?finitive Suite D?claration Provisoire Export'},
    {item: '1100', itemNm: 'Exportation D?finitive pour Passagers'},
    {item: '1200', itemNm: 'Exp?dition Mer/Air des marchandises sous douane'},
    {item: '1300', itemNm: 'Exp?dition mer/air des produits du cru'},
    {item: '1400', itemNm: 'Exp?dition mer/air des marchandises dej? tax?es'},
    {item: '1500', itemNm: 'Exportation directe par liquidation d\'office'},
    {item: '2100', itemNm: 'Exportation temporaire pour perfectionnement passif'},
    {item: '2192', itemNm: 'Exportation Temporaire pr Perfect. Passif Suite D?claration Provi. Exp'},
    {item: '2200', itemNm: 'Exportation temporaire pour retour en l\'?tat (exposition,...)'},
    {item: '2292', itemNm: 'Exportation Temporaire pr retour en ?tat Suite D?claration Provi. Exp.'},
    {item: '3050', itemNm: 'R?exportation suite Admission Temporaire Normale'},
    {item: '3051', itemNm: 'R?exportation suite AT pour perfectionnement actif'},
    {item: '3052', itemNm: 'R?exportation suite Admission Temporaire Sp?ciale'},
    {item: '3070', itemNm: 'R?exportation suite entrep?t de stockage'},
    {item: '3071', itemNm: 'R?exportation suite entrep?t de transformation'},
    {item: '3080', itemNm: 'R?exportation suite Transit'},
    {item: '3092', itemNm: 'R?exportation de Transit Suite D?claration Provisoire ? l\'Export'},
    {item: '3150', itemNm: 'R?exp?dition suite Admission Temporaire Normale'},
    {item: '3151', itemNm: 'R?exp?dition suite AT pour Perfectionnement actif'},
    {item: '3170', itemNm: 'R?exp?dition suite Entrep?t de Stockage'},
    {item: '3171', itemNm: 'R?exp?dition suite Entrep?t de Transformation'},
    {item: '3192', itemNm: 'R?exp?dition Suite D?claration Provisoire d\'exportation'},
    {item: '4000', itemNm: 'Mise ? la consommation directe'},
    {item: '4050', itemNm: 'Mise ? la consommation suite Admission Temporaire Normale'},
    {item: '4051', itemNm: 'Mise ? la consommation suite AT pour perfectionnement actif'},
    {item: '4052', itemNm: 'Mise ? la consommation suite Admission Temporaire Sp?ciale'},
    {item: '4070', itemNm: 'Mise ? la consommation suite Entrep?t de Stockage'},
    {item: '4071', itemNm: 'Mise ? la consommation suite  Entrep?t de Transformation'},
    {item: '4080', itemNm: 'Mise ? la consommation suite Transit National'},
    {item: '4095', itemNm: 'Mise ? la Consommation Suite Enl?vement Direct'},
    {item: '4100', itemNm: 'Mise ? la consommation pour passagers'},
    {item: '4200', itemNm: 'Mise ? la consommation par liquidation d\'office'},
    {item: '4250', itemNm: 'Mise ? la consommation par LO suite Admission Temporaire Normale'},
    {item: '4251', itemNm: 'Mise ? la consommation par LO suite AT par perfectionnement actif'},
    {item: '4252', itemNm: 'Mise ? la consommation par LO suite Admission Temporaire Sp?ciale'},
    {item: '4270', itemNm: 'Mise ? la consommation par LO suite Entrep?t de stockage'},
    {item: '4271', itemNm: 'Mise ? la consommation par LO suite Entrep?t de Transformation'},
    {item: '4280', itemNm: 'Mise ? la consommation par LO suite Transit National'},
    {item: '4281', itemNm: 'Mise ? la consommation par LO suite Transit Communautaire'},
    {item: '4295', itemNm: 'Mise ? la Consommation par Liquid. d\'Office Suite Enl?vement Direct'},
    {item: '5000', itemNm: 'Admission Temporaire Normale'},
    {item: '5050', itemNm: 'Admission Temporaire Normale Suite Admission Temporaire Normale'},
    {item: '5070', itemNm: 'Admission Temporaire Suite Entrep?t de Stockage'},
    {item: '5095', itemNm: 'Admission Temporaire Normale Suite Enl?vement Direct'},
    {item: '5100', itemNm: 'Admission Temporaire pour Perfectionnement Actif'},
    {item: '5170', itemNm: 'AT pour perfectionnement actif suite entrep?t de stockage'},
    {item: '5195', itemNm: 'AT pour Perfectionnement Actif, suite Enl?vement Direct'},
    {item: '5200', itemNm: 'Admission Temporaire Sp?ciale'},
    {item: '5250', itemNm: 'Admission Temporaire Sp?ciale Suite Admission Temporaire Normale'},
    {item: '5270', itemNm: 'Admission Temporaire Sp?ciale Suite Entrep?t de Stockage'},
    {item: '5295', itemNm: 'Admission Temporaire Speciale Suite Enl?vement Direct'},
    {item: '6021', itemNm: 'R?importation suite Perfectionnement Passif'},
    {item: '6022', itemNm: 'R?importation suite exp. temp. avec retour en l\'?tat'},
    {item: '7000', itemNm: 'Mise en entrep?t de Stockage Directe'},
    {item: '7070', itemNm: 'Mutation d\'entrep?t et changement de propri?taire'},
    {item: '7071', itemNm: 'Mise en entrep?t de stockage suite entrep?t de transformation'},
    {item: '7100', itemNm: 'Mise en entrep?t de Transformation suite Importation Directe'},
    {item: '7171', itemNm: 'Mutation d\'entrep?t de Transformation avec changement de propri?taire'},
    {item: '8000', itemNm: 'Transit National'},
    {item: '8070', itemNm: 'Transit National Suite Entrep?t de Stockage'},
    {item: '8100', itemNm: 'Transit Communautaire'},
    {item: '8170', itemNm: 'Transit Communautaire suite Entrep?t de Stockage'},
    {item: '8200', itemNm: 'Transit International'},
    {item: '8300', itemNm: 'Transbordement'},
    {item: '8400', itemNm: 'Transit par Pipeline'},
    {item: '9000', itemNm: 'Ventes aux Ench?res Publiques'},
    {item: '9200', itemNm: 'D?claration Provisoire ? l\'Exportation'},
    {item: '9300', itemNm: 'D?claration Provisoire ? la R?exportation des Admi. Temp. et Entrep?ts'},
    {item: '9400', itemNm: 'Ventes aux Ench?res Publiques des Dec. Pay?es non Enlev?es'},
    {item: '9500', itemNm: 'Enl?vement Direct'}
  ];

  // 특혜코드
  private preferCd = [
    {item: 'CAN_2016', itemNm: 'MARCHANDISES IMPORTS POUR CAN 2016'},
    {item: 'CAN_2019', itemNm: 'MARCHANDISES IMPORTS POUR CAN 2019'},
    {item: 'CEDAO', itemNm: 'Communaut? AF OUEST'},
    {item: 'CEEAC', itemNm: 'Tarif Preferentiel CEEAC'},
    {item: 'CEMAC', itemNm: 'Tarif Pr?f?rentiel'},
    {item: 'GRAND_PS', itemNm: 'IMPORTS GRANDS PROJETS STRUCTURANTS'},
    {item: 'ICI_EXPL', itemNm: 'INCIT. COMMUNE INVEST PHASE EXPLOIT'},
    {item: 'ICI_INST', itemNm: 'INCIT. COMMUNE INVEST PHASE INSTALL'},
    {item: 'ISI_ENTR', itemNm: 'INC. SPECIF INVEST ENTREP EXISTANTE'},
    {item: 'ISI_PRIO', itemNm: 'INC. SPECIF INVEST. SECT. PRIORITAI'},
    {item: 'PLANUT', itemNm: 'IMPORTS POUR PLAN URGENCE TRIENNAL'},
    {item: 'UE_G1_25', itemNm: 'PREFERENCE APE UE GROUPE I A 25%'}
  ];

  // 가격결정방법코드
  private valMethodCd = [
    {item: 'A', itemNm: 'Transaction Value (거래가격)'},
    {item: 'B', itemNm: 'Transaction Value of Identical Goods (동일물품거래가격)'},
    {item: 'C', itemNm: 'Transaction Value of Similar Goods(유사물품거래가격)'},
    {item: 'D', itemNm: 'Deductive Value (공제가격방법)'},
    {item: 'E', itemNm: 'Computed Value(산정가격)'},
    {item: 'F', itemNm: 'Reasonable means (합리적기준)'}
  ];

  // 항목분할여부
  private partialItemYn = [
    {item: 'Y', itemNm: 'Partial of Item'},
    {item: 'N', itemNm: 'All'}
  ];

  // 측정 단위
  private measureUnit = [
    {item: 'APZ', itemNm: 'Once GB, us (31,10348 g)'},
    {item: 'BID', itemNm: 'Bidon de 25 litres'},
    {item: 'BLD', itemNm: 'Barril vide (115,627 dc3)'},
    {item: 'BLL', itemNm: 'Barril (p?trole) (158,987 dm3)'},
    {item: 'BTL', itemNm: 'Bouteille'},
    {item: 'CAI', itemNm: 'Caisse'},
    {item: 'CAS', itemNm: 'Casier'},
    {item: 'CMQ', itemNm: 'Centim?tre cube'},
    {item: 'CRT', itemNm: 'Carton'},
    {item: 'CT1', itemNm: 'CONTENEUR 10 PIEDS'},
    {item: 'CT2', itemNm: 'CONTENEUR 20 PIEDS'},
    {item: 'CT4', itemNm: 'CONTENEUR 40 PIEDS'},
    {item: 'CTM', itemNm: 'Carat m?trique(200 mg = 2.10-4 kg)'},
    {item: 'DPC', itemNm: 'Douzaine de pi?ces'},
    {item: 'FUT', itemNm: 'F?t'},
    {item: 'GLL', itemNm: 'Gallon liquide (3,7854l dm3)'},
    {item: 'GRM', itemNm: 'Gramme'},
    {item: 'KGM', itemNm: 'Kilogramme'},
    {item: 'KWA', itemNm: 'Kilowat'},
    {item: 'LPA', itemNm: 'Litre d\'alcool pur'},
    {item: 'LTR', itemNm: 'Litre (1 dm3)'},
    {item: 'MTK', itemNm: 'M?tre carr?'},
    {item: 'MTQ', itemNm: 'M?tre cube'},
    {item: 'MTR', itemNm: 'M?tre lin?aire'},
    {item: 'NAR', itemNm: 'Nombre d\'articles'},
    {item: 'NMB', itemNm: 'Nombre'},
    {item: 'NPR', itemNm: 'Nombre de pairs'},
    {item: 'NTT', itemNm: 'Tonne Nette'},
    {item: 'PAI', itemNm: 'Paire'},
    {item: 'PAQ', itemNm: 'Paquet'},
    {item: 'PCE', itemNm: 'Pi?ce'},
    {item: 'PQT', itemNm: 'Paquet'},
    {item: 'RAM', itemNm: 'Rame'},
    {item: 'REG', itemNm: 'R?gime'},
    {item: 'SAC', itemNm: 'Sacs'},
    {item: 'TET', itemNm: 'T?tes'},
    {item: 'TNE', itemNm: 'Tonne m?trique (1000 kg)'},
    {item: 'UNT', itemNm: 'Unit?'}
  ];

  // 포장단위
  private pkgUnit = [
    {item: 'BALLE', itemNm: 'BALLE(S)'},
    {item: 'BIDON-M', itemNm: 'BIDON(S) METAL(AUX)'},
    {item: 'BIDON-P', itemNm: 'BIDON(S) PLASTIQUE(S)'},
    {item: 'BILLE', itemNm: 'BILLE(S)'},
    {item: 'BOBINE', itemNm: 'BOBINE(S)'},
    {item: 'BOIS', itemNm: 'BOIS'},
    {item: 'BOITE', itemNm: 'BOITE(S)'},
    {item: 'BOOLSTER', itemNm: 'BOOLSTER(S)'},
    {item: 'BOTTE', itemNm: 'BOTTE(S)'},
    {item: 'BOUTEILLE', itemNm: 'BOUTEILLE(S)'},
    {item: 'CAGEOT', itemNm: 'CAGEOT(S)'},
    {item: 'CAISSE-B', itemNm: 'CAISSE(S) EN BOIS'},
    {item: 'CAISSE-M', itemNm: 'CAISSE(S) METALIQUE(S)'},
    {item: 'CANTINE', itemNm: 'CANTINE(S)'},
    {item: 'CARTON', itemNm: 'CARTON(S)'},
    {item: 'CASIER', itemNm: 'CASIER(S)'},
    {item: 'CITERNE', itemNm: 'CITERNES(S)'},
    {item: 'COLIS', itemNm: 'COLIS'},
    {item: 'COLIS-A-N', itemNm: 'COLIS A NU'},
    {item: 'CONTENEUR', itemNm: 'CONTENEUR(S)'},
    {item: 'COURONNE', itemNm: 'COURONNE(S)'},
    {item: 'CUBITENEUR', itemNm: 'CUBITENEUR(S)'},
    {item: 'DIVERS', itemNm: 'DIVERS EMBALLAGES'},
    {item: 'ENVELOPPE', itemNm: 'ENVELOPPE(S)'},
    {item: 'FARDEAU', itemNm: 'FARDEAU(X)'},
    {item: 'FLACON', itemNm: 'FLACON(S)'},
    {item: 'FLAT', itemNm: 'FLAT(S)'},
    {item: 'FUT', itemNm: 'FUT(S)'},
    {item: 'GRAINE', itemNm: 'GRAINE(S)'},
    {item: 'GRUME', itemNm: 'GRUME(S)'},
    {item: 'LOT', itemNm: 'LOT(S)'},
    {item: 'PALETTE', itemNm: 'PALETTE(S)'},
    {item: 'PAQUET', itemNm: 'PAQUET(S)'},
    {item: 'PIECE', itemNm: 'PIECE(S)'},
    {item: 'PTIE-D-C', itemNm: 'PARTIE DE COLIS'},
    {item: 'ROULEAU', itemNm: 'ROULEAU(X)'},
    {item: 'SAC-P', itemNm: 'SAC(S) PLASTIQUE(S)'},
    {item: 'SAC-PA', itemNm: 'SAC(S) PAPIER(S)'},
    {item: 'SAC-T', itemNm: 'SAC(S) TISSU(S)'},
    {item: 'SACHET', itemNm: 'SACHET(S)'},
    {item: 'SEAU', itemNm: 'SEAU(X)'},
    {item: 'TAMBOUR', itemNm: 'TAMBOUR(S)'},
    {item: 'TETE', itemNm: 'TETE(S)'},
    {item: 'TONNEAU', itemNm: 'TONNEAU(X)'},
    {item: 'TOURET', itemNm: 'TOURET(S)'},
    {item: 'TUYAU', itemNm: 'TUYAU(X)'},
    {item: 'UNITE', itemNm: 'UNITE(S)'},
    {item: 'VALISE', itemNm: 'VALISE(S)'},
    {item: 'VEHICULE', itemNm: 'VEHICULE(S)'},
    {item: 'VEHICULE-COLIS', itemNm: 'Vehicule contenant des colis'},
    {item: 'VRAC-L', itemNm: 'VRAC LIQUIDE'},
    {item: 'VRAC-S', itemNm: 'VRAC SOLIDE'}
  ];

  // 계좌번호
  private accountNo = [
    {item: '1000000001234', itemNm: 'TRESOR BANK ACCOUNT'},
    {item: '1000000002345', itemNm: 'CITIBANK ACCOUNT'},
    {item: '1000000003456', itemNm: 'STANDARD BANK ACCOUNT'},
    {item: '1000000004567', itemNm: 'ECOBANK S.A. ACCOUNT'}
  ];

  constructor(
    public cmmGateway: CmmGatewayService
  ) { }

  // 코드목록 세팅
  public setCodeList(){
    this.codeList.set('ynCd', this.ynCd);
    this.codeList.set('dclrTpCd', this.dclrTpCd);
    this.codeList.set('planCd', this.planCd);
    this.codeList.set('sadTpCd', this.sadTpCd);
    this.codeList.set('destRegnCd', this.destRegnCd);
    this.codeList.set('deliveryCondCd', this.deliveryCondCd);
    this.codeList.set('unitCd', this.unitCd);
    this.codeList.set('payMethodCd', this.payMethodCd);
    this.codeList.set('bankCd', this.bankCd);
    this.codeList.set('securityTpCd', this.securityTpCd);
    this.codeList.set('trans1Cd', this.trans1Cd);
    this.codeList.set('transModCd', this.transModCd);
    // 품목
    this.codeList.set('markNumberNu', this.markNumberNu);
    this.codeList.set('epcCd', this.epcCd);
    this.codeList.set('preferCd', this.preferCd);
    this.codeList.set('valMethodCd', this.valMethodCd);
    this.codeList.set('partialItemYn', this.partialItemYn);
    this.codeList.set('measureUnit', this.measureUnit);
    this.codeList.set('pkgUnit', this.pkgUnit);

    this.codeList.set('accountNo', this.accountNo);

    return this.codeList;
  }

  // 세관코드조회
  public selectDclrOfcCd(){
    return [
      {cstmCd: 'CMABH', cstmNm: 'ABUNSHIE'},
      {cstmCd: 'CMABM', cstmNm: 'AMBAM'},
      {cstmCd: 'CMAMK', cstmNm: 'ABANG-MINKO'},
      {cstmCd: 'CMBDK', cstmNm: 'BARDAKE'},
      {cstmCd: 'CMBFS', cstmNm: 'BUREAU PRINCIPAL H.C DE BAFOUSSAM'},
      {cstmCd: 'CMBGA', cstmNm: 'B.S. BLANGOUA'},
      {cstmCd: 'CMBKL', cstmNm: 'DOUKOULA'},
      {cstmCd: 'CMBLB', cstmNm: 'BELABO'},
      {cstmCd: 'CMBLC', cstmNm: 'BALI'},
      {cstmCd: 'CMBMD', cstmNm: 'BAMENDA CUSTOMS MAIN OFFICE'},
      {cstmCd: 'CMBMP', cstmNm: 'BAMENDA POSTE'},
      {cstmCd: 'CMBNG', cstmNm: 'MBONGUE'},
      {cstmCd: 'CMBNY', cstmNm: 'BANYO'},
      {cstmCd: 'CMBON', cstmNm: 'BONIS Check-point'},
      {cstmCd: 'CMBRA', cstmNm: 'BOURRAH'},
      {cstmCd: 'CMBRT', cstmNm: 'BERTOUA'},
      {cstmCd: 'CMBSO', cstmNm: 'BAMUSO'},
      {cstmCd: 'CMBTA', cstmNm: 'BOTA'},
      {cstmCd: 'CMCLB', cstmNm: 'CAP LIMBOH'},
      {cstmCd: 'CMCMO', cstmNm: 'CAMPO'},
      {cstmCd: 'CMDBG', cstmNm: 'P.D. DABANGA'},
      {cstmCd: 'CMDCP', cstmNm: 'DOUALA COLIS POSTAUX & MESSAGERIES'},
      {cstmCd: 'CMDEM', cstmNm: 'DEMSA'},
      {cstmCd: 'CMDGD', cstmNm: 'Direction G?n?rale des Douanes'},
      {cstmCd: 'CMDLA', cstmNm: 'BPHC DLA-AEROPORT'},
      {cstmCd: 'CMDLP', cstmNm: 'DOUALA PORT'},
      {cstmCd: 'CMDLT', cstmNm: 'DOUALA TRANSFERT'},
      {cstmCd: 'CMDLY', cstmNm: 'BP 1C DE YOUPWE'},
      {cstmCd: 'CMDRB', cstmNm: 'BPHC DE BOURBEY'},
      {cstmCd: 'CMDRK', cstmNm: 'P.D. DARAK'},
      {cstmCd: 'CMDSA', cstmNm: 'DSCHANG'},
      {cstmCd: 'CMEBW', cstmNm: 'EBOLOWA'},
      {cstmCd: 'CMEKK', cstmNm: 'EKOK'},
      {cstmCd: 'CMETI', cstmNm: 'EKONDO-TITI'},
      {cstmCd: 'CMFGL', cstmNm: 'FIGUIL'},
      {cstmCd: 'CMFKL', cstmNm: 'FOTOKOL'},
      {cstmCd: 'CMGBL', cstmNm: 'GAROUA BOULAI'},
      {cstmCd: 'CMGBO', cstmNm: 'Gari Gombo'},
      {cstmCd: 'CMGHG', cstmNm: 'BPHC DE GASCHIGA'},
      {cstmCd: 'CMGLF', cstmNm: 'GOULFEY'},
      {cstmCd: 'CMGOU', cstmNm: 'BPHC GAROUA AEROPORT'},
      {cstmCd: 'CMGRA', cstmNm: 'BUREAU PRINCIPAL H.C DE GAROUA'},
      {cstmCd: 'CMIDN', cstmNm: 'IDENAU'},
      {cstmCd: 'CMKBA', cstmNm: 'KUMBA'},
      {cstmCd: 'CMKBI', cstmNm: 'KRIBI'},
      {cstmCd: 'CMKBP', cstmNm: 'KRIBI PORT'},
      {cstmCd: 'CMKKR', cstmNm: 'KOLE KRIBI TERMINAL'},
      {cstmCd: 'CMKLF', cstmNm: 'KOLOFATA'},
      {cstmCd: 'CMKOB', cstmNm: 'KOUTABA'},
      {cstmCd: 'CMKOL', cstmNm: 'KOLE TERMINAL'},
      {cstmCd: 'CMKSI', cstmNm: 'KYE-OSSI'},
      {cstmCd: 'CMKSR', cstmNm: 'KOUSSERI'},
      {cstmCd: 'CMKTZ', cstmNm: 'KENTZOU'},
      {cstmCd: 'CMKZA', cstmNm: 'KOZA'},
      {cstmCd: 'CMLBE', cstmNm: 'LOBE'},
      {cstmCd: 'CMLMB', cstmNm: 'LIMBE'},
      {cstmCd: 'CMLMI', cstmNm: 'LIMANI'},
      {cstmCd: 'CMMBL', cstmNm: 'B.S. MBLAME'},
      {cstmCd: 'CMMBR', cstmNm: 'Mb?r? Check-point'},
      {cstmCd: 'CMMKL', cstmNm: 'MOKOLO'},
      {cstmCd: 'CMMLD', cstmNm: 'MOLOUNDOU'},
      {cstmCd: 'CMMMF', cstmNm: 'MANFE'},
      {cstmCd: 'CMMRA', cstmNm: 'MAROUA SALAK'},
      {cstmCd: 'CMMVR', cstmNm: 'MAROUA'},
      {cstmCd: 'CMMYD', cstmNm: 'MAYO DARLEY'},
      {cstmCd: 'CMNDR', cstmNm: 'NGAOUNDERE'},
      {cstmCd: 'CMNGL', cstmNm: 'P.D. NGUELI'},
      {cstmCd: 'CMNKB', cstmNm: 'NKAMBE'},
      {cstmCd: 'CMNTM', cstmNm: 'POSTE DE NTAM'},
      {cstmCd: 'CMNWA', cstmNm: 'NWA'},
      {cstmCd: 'CMOUR', cstmNm: 'BATOURI'},
      {cstmCd: 'CMSCB', cstmNm: 'SOCAMBO'},
      {cstmCd: 'CMSGM', cstmNm: 'SANGMELIMA'},
      {cstmCd: 'CMSKB', cstmNm: 'SOCAMBO'},
      {cstmCd: 'CMTBR', cstmNm: 'TOUBORO'},
      {cstmCd: 'CMTGN', cstmNm: 'TIGNERE'},
      {cstmCd: 'CMTKO', cstmNm: 'BUREAU PRINCIPAL H.C DE TIKO'},
      {cstmCd: 'CMTRA', cstmNm: 'TOUROUA'},
      {cstmCd: 'CMWZA', cstmNm: 'WAZA'},
      {cstmCd: 'CMYAA', cstmNm: 'BPHC YDE-NSIMALEN'},
      {cstmCd: 'CMYAG', cstmNm: 'BPHC DES DOUANES DE YAOUNDE GARE'},
      {cstmCd: 'CMYAS', cstmNm: 'YASSA check-point'},
      {cstmCd: 'CMYCP', cstmNm: 'YAOUNDE COLIS POSTAUX ET MESSAGERIE'},
      {cstmCd: 'CMYGA', cstmNm: 'YAGOUA'}
    ];
  }

  // 국가코드조회
  public selectCountryCd(){
    return [
      {countryCd: 'AF', countryNm: 'Afghanistan'},
      {countryCd: 'AX', countryNm: 'Aland Islands'},
      {countryCd: 'AL', countryNm: 'Albania'},
      {countryCd: 'DZ', countryNm: 'Algeria'},
      {countryCd: 'AS', countryNm: 'American Samoa'},
      {countryCd: 'AD', countryNm: 'Andorra'},
      {countryCd: 'AO', countryNm: 'Angola'},
      {countryCd: 'AI', countryNm: 'Anguilla'},
      {countryCd: 'AQ', countryNm: 'Antarctica'},
      {countryCd: 'AG', countryNm: 'Antigua and Barbuda'},
      {countryCd: 'AR', countryNm: 'Argentina'},
      {countryCd: 'AM', countryNm: 'Armenia'},
      {countryCd: 'AW', countryNm: 'Aruba'},
      {countryCd: 'AU', countryNm: 'Australia'},
      {countryCd: 'AT', countryNm: 'Austria'},
      {countryCd: 'AZ', countryNm: 'Azerbaijan'},
      {countryCd: 'BS', countryNm: 'Bahamas'},
      {countryCd: 'BH', countryNm: 'Bahrain'},
      {countryCd: 'BD', countryNm: 'Bangladesh'},
      {countryCd: 'BB', countryNm: 'Barbados'},
      {countryCd: 'BY', countryNm: 'Belarus'},
      {countryCd: 'BE', countryNm: 'Belgium'},
      {countryCd: 'BZ', countryNm: 'Belize'},
      {countryCd: 'BJ', countryNm: 'Benin'},
      {countryCd: 'BM', countryNm: 'Bermuda'},
      {countryCd: 'BT', countryNm: 'Bhutan'},
      {countryCd: 'BO', countryNm: 'Bolivia'},
      {countryCd: 'BA', countryNm: 'Bosnia and Herzegovina'},
      {countryCd: 'BW', countryNm: 'Botswana'},
      {countryCd: 'BV', countryNm: 'Bouvet Island'},
      {countryCd: 'BR', countryNm: 'Brazil'},
      {countryCd: 'VG', countryNm: 'British Virgin Islands'},
      {countryCd: 'IO', countryNm: 'British Indian Ocean Territory'},
      {countryCd: 'BN', countryNm: 'Brunei Darussalam'},
      {countryCd: 'BG', countryNm: 'Bulgaria'},
      {countryCd: 'BF', countryNm: 'Burkina Faso'},
      {countryCd: 'BI', countryNm: 'Burundi'},
      {countryCd: 'KH', countryNm: 'Cambodia'},
      {countryCd: 'CM', countryNm: 'Cameroon'},
      {countryCd: 'CA', countryNm: 'Canada'},
      {countryCd: 'CV', countryNm: 'Cape Verde'},
      {countryCd: 'KY', countryNm: 'Cayman Islands '},
      {countryCd: 'CF', countryNm: 'Central African Republic'},
      {countryCd: 'TD', countryNm: 'Chad'},
      {countryCd: 'CL', countryNm: 'Chile'},
      {countryCd: 'CN', countryNm: 'China'},
      {countryCd: 'HK', countryNm: 'Hong Kong, SAR China'},
      {countryCd: 'MO', countryNm: 'Macao, SAR China'},
      {countryCd: 'CX', countryNm: 'Christmas Island'},
      {countryCd: 'CC', countryNm: 'Cocos (Keeling) Islands'},
      {countryCd: 'CO', countryNm: 'Colombia'},
      {countryCd: 'KM', countryNm: 'Comoros'},
      {countryCd: 'CG', countryNm: 'Congo (Brazzaville)'},
      {countryCd: 'CD', countryNm: 'Congo, (Kinshasa)'},
      {countryCd: 'CK', countryNm: 'Cook Islands '},
      {countryCd: 'CR', countryNm: 'Costa Rica'},
      {countryCd: 'CI', countryNm: 'Côte d\'Ivoire'},
      {countryCd: 'HR', countryNm: 'Croatia'},
      {countryCd: 'CU', countryNm: 'Cuba'},
      {countryCd: 'CY', countryNm: 'Cyprus'},
      {countryCd: 'CZ', countryNm: 'Czech Republic'},
      {countryCd: 'DK', countryNm: 'Denmark'},
      {countryCd: 'DJ', countryNm: 'Djibouti'},
      {countryCd: 'DM', countryNm: 'Dominica'},
      {countryCd: 'DO', countryNm: 'Dominican Republic'},
      {countryCd: 'EC', countryNm: 'Ecuador'},
      {countryCd: 'EG', countryNm: 'Egypt'},
      {countryCd: 'SV', countryNm: 'El Salvador'},
      {countryCd: 'GQ', countryNm: 'Equatorial Guinea'},
      {countryCd: 'ER', countryNm: 'Eritrea'},
      {countryCd: 'EE', countryNm: 'Estonia'},
      {countryCd: 'ET', countryNm: 'Ethiopia'},
      {countryCd: 'FK', countryNm: 'Falkland Islands (Malvinas) '},
      {countryCd: 'FO', countryNm: 'Faroe Islands'},
      {countryCd: 'FJ', countryNm: 'Fiji'},
      {countryCd: 'FI', countryNm: 'Finland'},
      {countryCd: 'FR', countryNm: 'France'},
      {countryCd: 'GF', countryNm: 'French Guiana'},
      {countryCd: 'PF', countryNm: 'French Polynesia'},
      {countryCd: 'TF', countryNm: 'French Southern Territories'},
      {countryCd: 'GA', countryNm: 'Gabon'},
      {countryCd: 'GM', countryNm: 'Gambia'},
      {countryCd: 'GE', countryNm: 'Georgia'},
      {countryCd: 'DE', countryNm: 'Germany'},
      {countryCd: 'GH', countryNm: 'Ghana'},
      {countryCd: 'GI', countryNm: 'Gibraltar '},
      {countryCd: 'GR', countryNm: 'Greece'},
      {countryCd: 'GL', countryNm: 'Greenland'},
      {countryCd: 'GD', countryNm: 'Grenada'},
      {countryCd: 'GP', countryNm: 'Guadeloupe'},
      {countryCd: 'GU', countryNm: 'Guam'},
      {countryCd: 'GT', countryNm: 'Guatemala'},
      {countryCd: 'GG', countryNm: 'Guernsey'},
      {countryCd: 'GN', countryNm: 'Guinea'},
      {countryCd: 'GW', countryNm: 'Guinea-Bissau'},
      {countryCd: 'GY', countryNm: 'Guyana'},
      {countryCd: 'HT', countryNm: 'Haiti'},
      {countryCd: 'HM', countryNm: 'Heard and Mcdonald Islands'},
      {countryCd: 'VA', countryNm: 'Holy See (Vatican City State)'},
      {countryCd: 'HN', countryNm: 'Honduras'},
      {countryCd: 'HU', countryNm: 'Hungary'},
      {countryCd: 'IS', countryNm: 'Iceland'},
      {countryCd: 'IN', countryNm: 'India'},
      {countryCd: 'ID', countryNm: 'Indonesia'},
      {countryCd: 'IR', countryNm: 'Iran, Islamic Republic of'},
      {countryCd: 'IQ', countryNm: 'Iraq'},
      {countryCd: 'IE', countryNm: 'Ireland'},
      {countryCd: 'IM', countryNm: 'Isle of Man '},
      {countryCd: 'IL', countryNm: 'Israel'},
      {countryCd: 'IT', countryNm: 'Italy'},
      {countryCd: 'JM', countryNm: 'Jamaica'},
      {countryCd: 'JP', countryNm: 'Japan'},
      {countryCd: 'JE', countryNm: 'Jersey'},
      {countryCd: 'JO', countryNm: 'Jordan'},
      {countryCd: 'KZ', countryNm: 'Kazakhstan'},
      {countryCd: 'KE', countryNm: 'Kenya'},
      {countryCd: 'KI', countryNm: 'Kiribati'},
      {countryCd: 'KP', countryNm: 'Korea (North)'},
      {countryCd: 'KR', countryNm: 'Korea (South)'},
      {countryCd: 'KW', countryNm: 'Kuwait'},
      {countryCd: 'KG', countryNm: 'Kyrgyzstan'},
      {countryCd: 'LA', countryNm: 'Lao PDR'},
      {countryCd: 'LV', countryNm: 'Latvia'},
      {countryCd: 'LB', countryNm: 'Lebanon'},
      {countryCd: 'LS', countryNm: 'Lesotho'},
      {countryCd: 'LR', countryNm: 'Liberia'},
      {countryCd: 'LY', countryNm: 'Libya'},
      {countryCd: 'LI', countryNm: 'Liechtenstein'},
      {countryCd: 'LT', countryNm: 'Lithuania'},
      {countryCd: 'LU', countryNm: 'Luxembourg'},
      {countryCd: 'MK', countryNm: 'Macedonia, Republic of'},
      {countryCd: 'MG', countryNm: 'Madagascar'},
      {countryCd: 'MW', countryNm: 'Malawi'},
      {countryCd: 'MY', countryNm: 'Malaysia'},
      {countryCd: 'MV', countryNm: 'Maldives'},
      {countryCd: 'ML', countryNm: 'Mali'},
      {countryCd: 'MT', countryNm: 'Malta'},
      {countryCd: 'MH', countryNm: 'Marshall Islands'},
      {countryCd: 'MQ', countryNm: 'Martinique'},
      {countryCd: 'MR', countryNm: 'Mauritania'},
      {countryCd: 'MU', countryNm: 'Mauritius'},
      {countryCd: 'YT', countryNm: 'Mayotte'},
      {countryCd: 'MX', countryNm: 'Mexico'},
      {countryCd: 'FM', countryNm: 'Micronesia, Federated States of'},
      {countryCd: 'MD', countryNm: 'Moldova'},
      {countryCd: 'MC', countryNm: 'Monaco'},
      {countryCd: 'MN', countryNm: 'Mongolia'},
      {countryCd: 'ME', countryNm: 'Montenegro'},
      {countryCd: 'MS', countryNm: 'Montserrat'},
      {countryCd: 'MA', countryNm: 'Morocco'},
      {countryCd: 'MZ', countryNm: 'Mozambique'},
      {countryCd: 'MM', countryNm: 'Myanmar'},
      {countryCd: 'NA', countryNm: 'Namibia'},
      {countryCd: 'NR', countryNm: 'Nauru'},
      {countryCd: 'NP', countryNm: 'Nepal'},
      {countryCd: 'NL', countryNm: 'Netherlands'},
      {countryCd: 'AN', countryNm: 'Netherlands Antilles'},
      {countryCd: 'NC', countryNm: 'New Caledonia'},
      {countryCd: 'NZ', countryNm: 'New Zealand'},
      {countryCd: 'NI', countryNm: 'Nicaragua'},
      {countryCd: 'NE', countryNm: 'Niger'},
      {countryCd: 'NG', countryNm: 'Nigeria'},
      {countryCd: 'NU', countryNm: 'Niue '},
      {countryCd: 'NF', countryNm: 'Norfolk Island'},
      {countryCd: 'MP', countryNm: 'Northern Mariana Islands'},
      {countryCd: 'NO', countryNm: 'Norway'},
      {countryCd: 'OM', countryNm: 'Oman'},
      {countryCd: 'PK', countryNm: 'Pakistan'},
      {countryCd: 'PW', countryNm: 'Palau'},
      {countryCd: 'PS', countryNm: 'Palestinian Territory'},
      {countryCd: 'PA', countryNm: 'Panama'},
      {countryCd: 'PG', countryNm: 'Papua New Guinea'},
      {countryCd: 'PY', countryNm: 'Paraguay'},
      {countryCd: 'PE', countryNm: 'Peru'},
      {countryCd: 'PH', countryNm: 'Philippines'},
      {countryCd: 'PN', countryNm: 'Pitcairn'},
      {countryCd: 'PL', countryNm: 'Poland'},
      {countryCd: 'PT', countryNm: 'Portugal'},
      {countryCd: 'PR', countryNm: 'Puerto Rico'},
      {countryCd: 'QA', countryNm: 'Qatar'},
      {countryCd: 'RE', countryNm: 'Réunion'},
      {countryCd: 'RO', countryNm: 'Romania'},
      {countryCd: 'RU', countryNm: 'Russian Federation'},
      {countryCd: 'RW', countryNm: 'Rwanda'},
      {countryCd: 'BL', countryNm: 'Saint-Barthélemy'},
      {countryCd: 'SH', countryNm: 'Saint Helena'},
      {countryCd: 'KN', countryNm: 'Saint Kitts and Nevis'},
      {countryCd: 'LC', countryNm: 'Saint Lucia'},
      {countryCd: 'MF', countryNm: 'Saint-Martin (French part)'},
      {countryCd: 'PM', countryNm: 'Saint Pierre and Miquelon '},
      {countryCd: 'VC', countryNm: 'Saint Vincent and Grenadines'},
      {countryCd: 'WS', countryNm: 'Samoa'},
      {countryCd: 'SM', countryNm: 'San Marino'},
      {countryCd: 'ST', countryNm: 'Sao Tome and Principe'},
      {countryCd: 'SA', countryNm: 'Saudi Arabia'},
      {countryCd: 'SN', countryNm: 'Senegal'},
      {countryCd: 'RS', countryNm: 'Serbia'},
      {countryCd: 'SC', countryNm: 'Seychelles'},
      {countryCd: 'SL', countryNm: 'Sierra Leone'},
      {countryCd: 'SG', countryNm: 'Singapore'},
      {countryCd: 'SK', countryNm: 'Slovakia'},
      {countryCd: 'SI', countryNm: 'Slovenia'},
      {countryCd: 'SB', countryNm: 'Solomon Islands'},
      {countryCd: 'SO', countryNm: 'Somalia'},
      {countryCd: 'ZA', countryNm: 'South Africa'},
      {countryCd: 'GS', countryNm: 'South Georgia and the South Sandwich Islands'},
      {countryCd: 'SS', countryNm: 'South Sudan'},
      {countryCd: 'ES', countryNm: 'Spain'},
      {countryCd: 'LK', countryNm: 'Sri Lanka'},
      {countryCd: 'SD', countryNm: 'Sudan'},
      {countryCd: 'SR', countryNm: 'Suriname'},
      {countryCd: 'SJ', countryNm: 'Svalbard and Jan Mayen Islands '},
      {countryCd: 'SZ', countryNm: 'Swaziland'},
      {countryCd: 'SE', countryNm: 'Sweden'},
      {countryCd: 'CH', countryNm: 'Switzerland'},
      {countryCd: 'SY', countryNm: 'Syrian Arab Republic (Syria)'},
      {countryCd: 'TW', countryNm: 'Taiwan, Republic of China'},
      {countryCd: 'TJ', countryNm: 'Tajikistan'},
      {countryCd: 'TZ', countryNm: 'Tanzania, United Republic of'},
      {countryCd: 'TH', countryNm: 'Thailand'},
      {countryCd: 'TL', countryNm: 'Timor-Leste'},
      {countryCd: 'TG', countryNm: 'Togo'},
      {countryCd: 'TK', countryNm: 'Tokelau '},
      {countryCd: 'TO', countryNm: 'Tonga'},
      {countryCd: 'TT', countryNm: 'Trinidad and Tobago'},
      {countryCd: 'TN', countryNm: 'Tunisia'},
      {countryCd: 'TR', countryNm: 'Turkey'},
      {countryCd: 'TM', countryNm: 'Turkmenistan'},
      {countryCd: 'TC', countryNm: 'Turks and Caicos Islands '},
      {countryCd: 'TV', countryNm: 'Tuvalu'},
      {countryCd: 'UG', countryNm: 'Uganda'},
      {countryCd: 'UA', countryNm: 'Ukraine'},
      {countryCd: 'AE', countryNm: 'United Arab Emirates'},
      {countryCd: 'GB', countryNm: 'United Kingdom'},
      {countryCd: 'US', countryNm: 'United States of America'},
      {countryCd: 'UM', countryNm: 'US Minor Outlying Islands'},
      {countryCd: 'UY', countryNm: 'Uruguay'},
      {countryCd: 'UZ', countryNm: 'Uzbekistan'},
      {countryCd: 'VU', countryNm: 'Vanuatu'},
      {countryCd: 'VE', countryNm: 'Venezuela (Bolivarian Republic)'},
      {countryCd: 'VN', countryNm: 'Viet Nam'},
      {countryCd: 'VI', countryNm: 'Virgin Islands, US'},
      {countryCd: 'WF', countryNm: 'Wallis and Futuna Islands '},
      {countryCd: 'EH', countryNm: 'Western Sahara'},
      {countryCd: 'YE', countryNm: 'Yemen'},
      {countryCd: 'ZM', countryNm: 'Zambia'},
      {countryCd: 'ZW', countryNm: 'Zimbabwe'}
    ];
  }

  // 업체정보조회
  public selectCompanyNo(){
    return [
      {bizNo: '1230012340', bizNm: 'HIGH SIERRA CRUDE OIL MARKETING L', bizAddr: '14100 SAN PEDRO AVE STE 501 SAN ANTONIO, TX 78232 4363'},
      {bizNo: '1230012341', bizNm: 'FLATIRONS RESOURCES LLC', bizAddr: '11080 CIRCLE POINT RD STE 180 WESTMINSTER, CO 80020 2771'},
      {bizNo: '1230012342', bizNm: 'ELK OPERATING COMPANY LLC', bizAddr: '123 W 1ST ST STE 490 CASPER, WY 82601 7500'},
      {bizNo: '1230012343', bizNm: 'P & H OIL CO, LLC', bizAddr: 'PO BOX 645 PINE BLUFFS, WY 82082 0645'},
      {bizNo: '1230012344', bizNm: 'DEVON ENERGY PRODUCTION CO', bizAddr: '333 W SHERIDAN AVE OKLAHOMA CITY, OK 73102 5015'},
      {bizNo: '1230012345', bizNm: 'LILIS ENERGY, INC.', bizAddr: '300 E SONTERRA BLVD STE 1220 SAN ANTONIO, TX 78258 4077'},
      {bizNo: '1230012346', bizNm: 'HUDSON INSURANCE COMPANY', bizAddr: '100 WILLIAM ST FL 5 NEW YORK, NY 10038 5044'},
      {bizNo: '1230012347', bizNm: 'INTEGRITY DRILLING', bizAddr: ''},
      {bizNo: '1230012348', bizNm: 'INTERNATIONAL PETROLEUM SERVICE', bizAddr: '700 N MAIN ST EUREKA, KS 67045 1320'},
      {bizNo: '1230012349', bizNm: 'FOUR W OIL CO., LLC', bizAddr: '112 WEST 17TH ST PO BOX 7 FALLS CITY, NE 68355 2640'}
    ];
  }

  // 보세구역
  public selectWarehouseCd(){
    return [
      {warehouseCd: '02011051', warehouseNm: '선명아암물류(주)제2보세창고'},
      {warehouseCd: '02011099', warehouseNm: '대한싸이로 보세창고'},
      {warehouseCd: '02011109', warehouseNm: '대한통운(주)항동 보세창고'},
      {warehouseCd: '02011123', warehouseNm: '대한통운(주)연안창고'},
      {warehouseCd: '02011147', warehouseNm: '삼양베이커 보세창고'},
      {warehouseCd: '02011178', warehouseNm: '마이트앤메인 보세창고'},
      {warehouseCd: '02011192', warehouseNm: '임광 제3보세창고'},
      {warehouseCd: '02011202', warehouseNm: '(주)흥아로지스틱스 보세창고'},
      {warehouseCd: '02011219', warehouseNm: '진아(주) 보세창고'},
      {warehouseCd: '02011226', warehouseNm: '가산로지스틱스 보세창고'},
      {warehouseCd: '02011233', warehouseNm: '영진탱크 보세창고'},
      {warehouseCd: '02011240', warehouseNm: '연합 보세창고'},
      {warehouseCd: '02011264', warehouseNm: '인성산업(주)위험물 보세창고'},
      {warehouseCd: '02011271', warehouseNm: '인일창고(주)보세창고'},
      {warehouseCd: '02011295', warehouseNm: '한일탱크(북항) 보세창고'},
      {warehouseCd: '02011305', warehouseNm: '한일탱크터미널(주)인천보세창고'},
      {warehouseCd: '02011329', warehouseNm: '선광싸이로 보세창고'},
      {warehouseCd: '02011350', warehouseNm: '한진싸이로 보세창고'},
      {warehouseCd: '02011367', warehouseNm: '대한통운(주)싸이로 보세창고'},
      {warehouseCd: '02011374', warehouseNm: '대한통운 제2 보세창고'},
      {warehouseCd: '02011398', warehouseNm: '대호창고(주)제일보세창고'},
      {warehouseCd: '02011453', warehouseNm: '동부냉장.냉동 보세창고'},
      {warehouseCd: '02011477', warehouseNm: '연안창고(주)보세창고'},
      {warehouseCd: '02011501', warehouseNm: '대한싸이로남항 보세창고'},
      {warehouseCd: '02011518', warehouseNm: '원일 보세창고'},
      {warehouseCd: '02011525', warehouseNm: '(주)항도 보세창고'},
      {warehouseCd: '02011628', warehouseNm: '(주)동방 보세창고'},
      {warehouseCd: '02010005', warehouseNm: '(주)한진국제 보세창고'},
      {warehouseCd: '02010010', warehouseNm: '(주)아이엔티씨'},
      {warehouseCd: '02010011', warehouseNm: '(주)대상물류 제2창고'},
      {warehouseCd: '02010013', warehouseNm: '(주)화인통상'},
      {warehouseCd: '02010014', warehouseNm: '동부인천다목적터미널보세창고'}
    ];
  }

  // 품목코드조회
  public selectCommodityCd(){
    return [
      {commodityCd: '02075300', commodityNm: 'Fatty livers of domestic geese, fresh or chilled'},
      {commodityCd: '02075410', commodityNm: 'Fresh or chilled cuts of domestic geese, boneless'},
      {commodityCd: '02075421', commodityNm: 'Fresh or chilled halves or quarters of domestic geese'},
      {commodityCd: '02075431', commodityNm: 'Fresh or chilled whole wings of domestic geese'},
      {commodityCd: '02075441', commodityNm: 'Fresh or chilled backs, necks, backs with necks attached, rumps and wing-tips of domestic geese'},
      {commodityCd: '02075451', commodityNm: 'Fresh or chilled breasts and cuts thereof, of domestic geese, with bone in'},
      {commodityCd: '02075461', commodityNm: 'Fresh or chilled legs and cuts thereof, of domestic geese, with bone in'},
      {commodityCd: '02075471', commodityNm: 'Fresh or chilled paletots of domestic geese, with bone in'},
      {commodityCd: '02075481', commodityNm: 'Fresh or chilled cuts of domestic geese, with bone in, n.e.s.'},
      {commodityCd: '02075491', commodityNm: 'Fresh or chilled livers of domestic geese (excl. fatty)'},
      {commodityCd: '02075499', commodityNm: 'Fresh or chilled edible offal of domestic geese (excl. livers)'},
      {commodityCd: '02075510', commodityNm: 'Frozen cuts of domestic geese, boneless'},
      {commodityCd: '02075521', commodityNm: 'Frozen halves or quarters of domestic geese'},
      {commodityCd: '02075531', commodityNm: 'Frozen whole wings of domestic geese'},
      {commodityCd: '02075541', commodityNm: 'Frozen  backs, necks, backs with necks attached, rumps and wing-tips of domestic geese'},
      {commodityCd: '02075551', commodityNm: 'Frozen breasts and cuts thereof, of domestic geese, with bone in'},
      {commodityCd: '02075561', commodityNm: 'Frozen legs and cuts thereof, of domestic geese, with bone in'},
      {commodityCd: '02075571', commodityNm: 'Frozen paletots of domestic geese, with bone in'},
      {commodityCd: '02075581', commodityNm: 'Frozen cuts of domestic geese, with bone in, n.e.s.'},
      {commodityCd: '02075593', commodityNm: 'Frozen fatty livers of domestic geese'},
      {commodityCd: '02075595', commodityNm: 'Frozen livers of domestic geese (excl. fatty)'},
      {commodityCd: '02075599', commodityNm: 'Frozen edible offal of domestic geese (excl. livers)'},
      {commodityCd: '02076005', commodityNm: 'Fresh, chilled or frozen domestic guinea fowls, not cut in pieces'},
      {commodityCd: '02076010', commodityNm: 'Fresh, chilled or frozen cuts of domestic guinea fowls, boneless'},
      {commodityCd: '02076021', commodityNm: 'Fresh, chilled or frozen halves or quarters of domestic guinea fowls'},
      {commodityCd: '02076031', commodityNm: 'Fresh, chilled or frozen whole wings of domestic guinea fowls'}
    ];
  }

  // 세관절차코드(APC)
  public selectApcCd(){
    return [
      {apcCd: '000', apcNm: 'R?gime commun'},
      {apcCd: '100', apcNm: 'Exon?ration totale pour la BEAC ? l\'import et l\'export des fonds'},
      {apcCd: '100', apcNm: 'Exon?ration totale pour la BEAC ? l\'import et l\'export des fonds'},
      {apcCd: '100', apcNm: 'Exon?ration totale pour la BEAC ? l\'import et l\'export des fonds'},
      {apcCd: '105', apcNm: 'Franchises Diplomatiques et assimil?s (Acte 2/92 UDEAC)'},
      {apcCd: '105', apcNm: 'Franchises Diplomatiques et assimil?s (Acte 2/92 UDEAC)'},
      {apcCd: '105', apcNm: 'Franchises Diplomatiques et assimil?s (Acte 2/92 UDEAC)'},
      {apcCd: '107', apcNm: 'Franchises pour dons ? l\'Etat (Acte 2/92 UDEAC)'},
      {apcCd: '107', apcNm: 'Franchises pour dons ? l\'Etat (Acte 2/92 UDEAC)'},
      {apcCd: '107', apcNm: 'Franchises pour dons ? l\'Etat (Acte 2/92 UDEAC)'},
      {apcCd: '108', apcNm: 'Franchises pour Dons au Chef d\'Etat et de Gouvernement (Acte 2/92)'},
      {apcCd: '108', apcNm: 'Franchises pour Dons au Chef d\'Etat et de Gouvernement (Acte 2/92)'},
      {apcCd: '108', apcNm: 'Franchises pour Dons au Chef d\'Etat et de Gouvernement (Acte 2/92)'},
      {apcCd: '109', apcNm: 'Franchises pour Membres du personnel des ambassades  (Acte 2/92)'},
      {apcCd: '109', apcNm: 'Franchises pour Membres du personnel des ambassades  (Acte 2/92)'},
      {apcCd: '109', apcNm: 'Franchises pour Membres du personnel des ambassades  (Acte 2/92)'},
      {apcCd: '110', apcNm: 'Franchise pour Membres du personnel des organisations Int.(A.2/92)'},
      {apcCd: '110', apcNm: 'Franchise pour Membres du personnel des organisations Int.(A.2/92)'},
      {apcCd: '110', apcNm: 'Franchise pour Membres du personnel des organisations Int.(A.2/92)'},
      {apcCd: '111', apcNm: 'Franchise pour Membres du personnel des consulats (Acte 2/92)'},
      {apcCd: '111', apcNm: 'Franchise pour Membres du personnel des consulats (Acte 2/92)'},
      {apcCd: '111', apcNm: 'Franchise pour Membres du personnel des consulats (Acte 2/92)'},
      {apcCd: '112', apcNm: 'Effets et objets mobiliers import?s lors changement r?sidence (A.2/92)'},
      {apcCd: '112', apcNm: 'Effets et objets mobiliers import?s lors changement r?sidence (A.2/92)'},
      {apcCd: '112', apcNm: 'Effets et objets mobiliers import?s lors changement r?sidence (A.2/92)'},
      {apcCd: '113', apcNm: 'Effets et objets en cours d\'usage provenant d\'h?ritage (Acte 2/92)'},
      {apcCd: '113', apcNm: 'Effets et objets en cours d\'usage provenant d\'h?ritage (Acte 2/92)'},
      {apcCd: '113', apcNm: 'Effets et objets en cours d\'usage provenant d\'h?ritage (Acte 2/92)'},
      {apcCd: '114', apcNm: 'Envois destin?s aux oeuvres de solidarit? de caract?re national(A.2/92'},
      {apcCd: '114', apcNm: 'Envois destin?s aux oeuvres de solidarit? de caract?re national(A.2/92'},
      {apcCd: '114', apcNm: 'Envois destin?s aux oeuvres de solidarit? de caract?re national(A.2/92'},
      {apcCd: '115', apcNm: 'Produits et objets destin?s ? la c?l?bration des cultes (Acte 2/92)'},
      {apcCd: '115', apcNm: 'Produits et objets destin?s ? la c?l?bration des cultes (Acte 2/92)'},
      {apcCd: '115', apcNm: 'Produits et objets destin?s ? la c?l?bration des cultes (Acte 2/92)'},
      {apcCd: '116', apcNm: 'Effets personnels usag?s'},
      {apcCd: '116', apcNm: 'Effets personnels usag?s'},
      {apcCd: '116', apcNm: 'Effets personnels usag?s'},
      {apcCd: '116', apcNm: 'Effets personnels usag?s'},
      {apcCd: '116', apcNm: 'Effets personnels usag?s'},
      {apcCd: '120', apcNm: 'Mat?riels et produits destin?s ? ASECNA (Acte 2/92)'},
      {apcCd: '120', apcNm: 'Mat?riels et produits destin?s ? ASECNA (Acte 2/92)'},
      {apcCd: '120', apcNm: 'Mat?riels et produits destin?s ? ASECNA (Acte 2/92)'},
      {apcCd: '121', apcNm: 'Mat?riels et produits destin?s aux compagnies a?riennes (Acte 2/92)'},
      {apcCd: '121', apcNm: 'Mat?riels et produits destin?s aux compagnies a?riennes (Acte 2/92)'},
      {apcCd: '121', apcNm: 'Mat?riels et produits destin?s aux compagnies a?riennes (Acte 2/92)'},
      {apcCd: '122', apcNm: 'Objets destin?s aux collections des mus?es publics et bib. (Act 28/94)'},
      {apcCd: '123', apcNm: 'Livres,documents et publicat? destin?s aux sces & bibl. publics(28/94)'},
      {apcCd: '124', apcNm: 'Mat?riels ?ducatifs & culturels selon Ac.Florence & repris Ac.28/94'},
      {apcCd: '124', apcNm: 'Mat?riels ?ducatifs & culturels selon Ac.Florence & repris Ac.28/94'},
      {apcCd: '124', apcNm: 'Mat?riels ?ducatifs & culturels selon Ac.Florence & repris Ac.28/94'},
      {apcCd: '200', apcNm: 'Exon?ration totale du Precompte'},
      {apcCd: '201', apcNm: 'IMPRIMERIE ST PAUL : Taux DDI cat. 1 et TVA z?ro'},
      {apcCd: '201', apcNm: 'IMPRIMERIE ST PAUL : Taux DDI cat. 1 et TVA z?ro'},
      {apcCd: '201', apcNm: 'Mat.1?res Indust Edition : Taux DDI cat. 1 et TVA z?ro'},
      {apcCd: '202', apcNm: 'SUMOCAM: D?classement Taux DDI Cat?gorie 2'},
      {apcCd: '203', apcNm: 'SOPROICAM: Taux DDI Cat?gorie 1 et TVA z?ro'},
      {apcCd: '203', apcNm: 'Taux DDI Cat?gorie 1 et TVA z?ro'},
      {apcCd: '203', apcNm: 'SOPROICAM: Taux DDI Cat?gorie 1 et TVA z?ro'},
      {apcCd: '204', apcNm: 'Article 128(6) du code g?n?ral des Imp?ts,Biens annexe 1 & entrants'},
      {apcCd: '205', apcNm: 'IMSOFER : D?classement taux DDI cat?gorie 2'},
      {apcCd: '206', apcNm: 'D?classement Taux Droit de Douane au Cat?gorie 3 (20%)'},
      {apcCd: '207', apcNm: 'D?classement du taux du droit de douane ? la cat. 1 (5%)'},
      {apcCd: '208', apcNm: 'DECLASSEMENT A LA CAT 2 (TAUX DDI A 10%)'},
      {apcCd: '209', apcNm: 'Taux DDI ? 5% et TVA ? 16,5%'},
      {apcCd: '209', apcNm: 'Taux DDI ? 5% et TVA ? 16,5%'},
      {apcCd: '209', apcNm: 'Taux DDI ? 5% et TVA ? 15% et plafonnement RI ? 50000'},
      {apcCd: '209', apcNm: 'Taux DDI ? 5% et TVA ? 16.5% et max RI 50000'},
      {apcCd: '209', apcNm: 'Taux DDI ? 5% et TVA ? 16.5%'},
      {apcCd: '209', apcNm: 'Taux DDI ? 5% et TVA ? 16.5%'},
      {apcCd: '209', apcNm: 'Taux DDI ? 5% et TVA ? 15% et plafonnement RI ? 50000'},
      {apcCd: '210', apcNm: 'Liquidation du Pr?compte'},
      {apcCd: '213', apcNm: 'Taux DDI Cat?gorie 2 et TVA z?ro'},
      {apcCd: '214', apcNm: 'DDI ? 5% et exon?ration Redevance Droit d\'auteur'},
      {apcCd: '214', apcNm: 'DDI ? 5% et exon?ration Redevance Droit d\'auteur'},
      {apcCd: '214', apcNm: 'DDI ? 5% et exon?ration Redevance Droit d\'auteur'},
      {apcCd: '220', apcNm: 'D?classement TEC ? 10% sur ciment svt Ordonnance 2008'},
      {apcCd: '221', apcNm: 'D?classement TEC ? 5% sur Clinker svt Ordonnance 2008'},
      {apcCd: '300', apcNm: 'Exon?ration Mat?riel d\'exploration des soci?t?s p?troli?res'},
      {apcCd: '310', apcNm: 'Ravitaillement par Soutage'},
      {apcCd: '320', apcNm: 'Avitaillement des navires'},
      {apcCd: '350', apcNm: 'Exon?ration Droits et Taxes consommation interne SONARA'},
      {apcCd: '500', apcNm: 'Exon?ration droit de sortie uniquement'},
      {apcCd: '501', apcNm: 'SPN - Exon?ration Droits de sortie/Produits Manufactur?s'},
      {apcCd: '501', apcNm: 'St? S.P.N Exon?ration Droits de sortie/Produits Manufactur?s'},
      {apcCd: '501', apcNm: 'SIPCA - Exon?ration Droits de sortie/Produits Manufactur?s'},
      {apcCd: '501', apcNm: 'Exon?ration droits de sortie Produits Manufact. St? S.P.N'},
      {apcCd: '501', apcNm: 'SPN - Exon?ration Droits de sortie/Produits Manufactur?s'},
      {apcCd: '501', apcNm: 'St? S.P.N Exon?ration droits de sortie/Produits Manufactur?s'},
      {apcCd: '502', apcNm: 'St? MAYA & Cie.Exon?ration des Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '503', apcNm: 'St? PILCAM.Exon?ration des Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '504', apcNm: 'St? NESTLE CAM.Exon?ration des Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '504', apcNm: 'St? NESTLE CAM.Exon?ration des Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '505', apcNm: 'St? FERME SUISSE.Exon?ration des Droits de Sortie/Produits Manufact.'},
      {apcCd: '506', apcNm: 'PARFUM. GANDOUR Exon?ration des Droits de Sortie/produits manufactur?s'},
      {apcCd: '506', apcNm: 'PARFUMERIE GANDOUR Exon?ration  Droits de Sortie/produits manufactur?s'},
      {apcCd: '507', apcNm: 'UNALOR Exon?ration des Droits de Sortie sur produits manufactur?s'},
      {apcCd: '508', apcNm: 'PANZANI CAMEROUN / EXONERATION DDS'},
      {apcCd: '508', apcNm: 'PANZANI/ EXONERATION DDS'},
      {apcCd: '509', apcNm: 'OK PLASTIC - Exon?ration DDS sur produits manufactur?s'},
      {apcCd: '509', apcNm: 'OK PLASTIC - Exon?ration DS sur produits manufactur?s'},
      {apcCd: '510', apcNm: 'CHOCOCAM - Exon?ration droits de sortie sur produits manufactur?s'},
      {apcCd: '510', apcNm: 'CHOCOCOM - Exon?ration droits de sortie sur produits manufactur?s'},
      {apcCd: '511', apcNm: 'CIAC - Exon?ration DDS sur produits manufactur?s'},
      {apcCd: '511', apcNm: 'CIAC - Exon?ration DS sur produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie /Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM Exon?ration Droits de Sortie /Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits manufactur?s'},
      {apcCd: '512', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits manufactur?s'},
      {apcCd: '513', apcNm: 'SOCAVER - Exon?ration Droits de Sortie /Produits manufactur?s'},
      {apcCd: '514', apcNm: 'CCIC - Exon?ration Droits de sortie /produits manufactur?s'},
      {apcCd: '515', apcNm: 'SIPCA Exon?ration Droits de sortie / Produits manufactur?s'},
      {apcCd: '516', apcNm: 'PLASTICAM - Exon?ration Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '516', apcNm: 'XXX'},
      {apcCd: '516', apcNm: 'TORRECAM Exon?ration Droits de sortie / Concessions foresti?res'},
      {apcCd: '517', apcNm: 'SOC - Exon?ration Droits de Sortie / Produits Manufactur?s'},
      {apcCd: '518', apcNm: 'PASTA - Droits de Sortie / Produits Manufactur?s'},
      {apcCd: '519', apcNm: 'SIPLAST - Droits de Sortie / Produits manufactur?s'},
      {apcCd: '520', apcNm: 'GUINNESS - Droits de Sortie / Produits Manufactur?s'},
      {apcCd: '520', apcNm: 'GUINNESS - Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '521', apcNm: 'C.C.O Exon?ration des droits de sortie'},
      {apcCd: '521', apcNm: 'C.C.O Exon?ration des droits de sortie'},
      {apcCd: '522', apcNm: 'SAFCA Exon?ration des Droits de Sortie'},
      {apcCd: '523', apcNm: 'VITAL COSMETICS / Exon?ration des droits de sortie'},
      {apcCd: '524', apcNm: 'MDC / Exon?ration des droits de sortie'},
      {apcCd: '525', apcNm: 'SOCIPEC / Exon?ration des droits de Sortie'},
      {apcCd: '526', apcNm: 'DIVA / Exon?ration des droits de sortie'},
      {apcCd: '527', apcNm: 'ALUBASSA / Exon?ration des droits de sortie'},
      {apcCd: '528', apcNm: 'SOURCE DU PAYS - Exon?ration Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '529', apcNm: 'ATLANTIS PLASTICS - Exon?ration Droits de Sortie/Produits Manufactur?s'},
      {apcCd: '530', apcNm: 'Exon?ration Droits de Sortie des Soci?t?s P?troli?res'},
      {apcCd: '531', apcNm: 'STE SOCAPURSEL - Exon?ration Droits de Sortie Produits Manufactur?s'},
      {apcCd: '532', apcNm: 'FAFINSA - Exon?ration Droits de Sortie / Produits Manufactur?s'},
      {apcCd: '533', apcNm: 'CICAM / Exon?ration DDS'},
      {apcCd: '534', apcNm: 'SEMME / Exon?ration Des Droits de Sortie'},
      {apcCd: '535', apcNm: 'OK FOODS / Exon?ration des Droits de Sortie'},
      {apcCd: '536', apcNm: 'HEVECAM / Exon?rations des droits de sortie'},
      {apcCd: '537', apcNm: 'SOCATRAL / Exon?ration des droits de sortie'},
      {apcCd: '538', apcNm: 'MULTIPRINT / Exon?ration Droits de Sortie'},
      {apcCd: '551', apcNm: 'CDC - Exon?ration des Droits de sortie sur produits manafactur?s'},
      {apcCd: '599', apcNm: 'EXONERATION DROITS DE DOUANE GARANTIS ET DROITS DE SORTIE'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '600', apcNm: 'Exon?ration de 50% des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes sauf RI'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '601', apcNm: 'Exon?ration Totale des Droits et Taxes'},
      {apcCd: '602', apcNm: 'Calcul DDI au taux r?duit de 5% et Exo autres taxes'},
      {apcCd: '602', apcNm: 'Calcul des Droits & Taxes au taux r?duit de 5%'},
      {apcCd: '602', apcNm: 'Calcul des Droits & Taxes au taux r?duit de 5%'},
      {apcCd: '602', apcNm: 'Calcul des Droits & Taxes au taux r?duit de 5%'},
      {apcCd: '602', apcNm: 'Calcul des Droits & Taxes au taux r?duit de 5%'},
      {apcCd: '603', apcNm: 'Exon?ration Totale Sauf Droits de Douanes et la Redevance Informatique'},
      {apcCd: '604', apcNm: 'CICAM / Exon?ration droits & taxes sur produits sauf RI'},
      {apcCd: '605', apcNm: 'Exon?ration totale des Droits et taxes'},
      {apcCd: '606', apcNm: 'Plafonnement RI Export ? 15000'},
      {apcCd: '606', apcNm: 'Plafonnement RI Export ? 15000'},
      {apcCd: '606', apcNm: 'Plafonnement RI Export ? 15000'},
      {apcCd: '606', apcNm: 'Plafonnement RI Export ? 15000'},
      {apcCd: '607', apcNm: 'Exon?ration droits et taxes sauf RI et Pr?compte'},
      {apcCd: '608', apcNm: 'Exon?ration de DDI, TCI et OHADA'},
      {apcCd: '608', apcNm: 'Exon?ration de DDI, TCI, PCT et OHADA'},
      {apcCd: '608', apcNm: 'Exon?ration de DDI, TCI et OHADA'},
      {apcCd: '609', apcNm: 'Exon?ration Pr?compte et DDI ? 5%'},
      {apcCd: '610', apcNm: 'Exon?ration sauf RI, TCI et OHADA'},
      {apcCd: '610', apcNm: 'Exon?ration sauf RI, TCI et OHADA'},
      {apcCd: '610', apcNm: 'Exon?ration sauf RI, CCI, TCI et OHADA'},
      {apcCd: '611', apcNm: 'Exon?ration sauf TVA et RI'},
      {apcCd: '611', apcNm: 'Exon?ration sauf TVA et RI'},
      {apcCd: '611', apcNm: 'Exon?ration sauf TVA et RI'},
      {apcCd: '612', apcNm: 'Exon?ration DDI, OHADA et TCI'},
      {apcCd: '613', apcNm: 'Exon?ration des droits et taxes sauf TVA'},
      {apcCd: '613', apcNm: 'Exon?ration des droits et taxes sauf TVA'},
      {apcCd: '613', apcNm: 'Exon?ration des droits et taxes sauf TVA'},
      {apcCd: '614', apcNm: 'Exon?ration DDI uniquement'},
      {apcCd: '615', apcNm: 'Exon?ration Droit d\'Accises'},
      {apcCd: '616', apcNm: 'Exon?ration des Droits & Taxes sauf TVA, RI et PCT'},
      {apcCd: '617', apcNm: 'Exon?ration TEC et TVA uniquement'},
      {apcCd: '618', apcNm: 'Exon?ration TCI et OHADA'},
      {apcCd: '619', apcNm: 'Garantie DDI pour EX3'},
      {apcCd: '620', apcNm: 'Exon?ration de 30% des Droits et Taxes'},
      {apcCd: '621', apcNm: 'Exon?ration de 40% des Droits et Taxes'},
      {apcCd: '622', apcNm: 'Exon?ration de 70% des Droits et Taxes'},
      {apcCd: '623', apcNm: 'Exon?ration de 60% des Droits et Taxes'},
      {apcCd: '624', apcNm: 'Exon?ration de 80% des Droits et taxes'},
      {apcCd: '625', apcNm: 'Exon?ration de 15% des Droits et Taxes'},
      {apcCd: '625', apcNm: 'Exon?ration de 15% des Droits et Taxes'},
      {apcCd: '625', apcNm: 'Exon?ration de 15% des Droits et Taxes'},
      {apcCd: '626', apcNm: 'Exon?ration de 25% des Droits et Taxes'},
      {apcCd: '627', apcNm: 'Exon?ration de 35% des Droits et Taxes'},
      {apcCd: '628', apcNm: 'Exon?ration de 20% des Droits et Taxes'},
      {apcCd: '629', apcNm: 'Exon?ration de 95% des Droits et taxes'},
      {apcCd: '630', apcNm: 'Exon?ration de 75% des Droits et taxes de douane'},
      {apcCd: '631', apcNm: 'Exon?ration de 90% des Droits et taxes'},
      {apcCd: '632', apcNm: 'Exon?ration de 10% des Droits et Taxes'},
      {apcCd: '632', apcNm: 'Exon?ration de 10% des Droits et Taxes'},
      {apcCd: '632', apcNm: 'Exon?ration de 10% des Droits et Taxes'},
      {apcCd: '633', apcNm: 'Exon?ration de 45% des Droits et taxes'},
      {apcCd: '634', apcNm: 'DAC au taux r?duit de 12.5%'},
      {apcCd: '634', apcNm: 'DAC au taux r?duit de 12.5%'},
      {apcCd: '634', apcNm: 'DAC au taux r?duit de 12.5%'},
      {apcCd: '635', apcNm: 'EXO PRECOMPTE TAUX REDUIT DAC A 12.5'},
      {apcCd: '636', apcNm: 'Taux r?duit DAC ? 12.5%'},
      {apcCd: '660', apcNm: 'Exoneration des droits et taxes sauf RI,TCI et OHADA'},
      {apcCd: '661', apcNm: 'Exoneration des droits et taxes sauf RI, CCI et OHADA'},
      {apcCd: '700', apcNm: 'Exon?ration totale de la TVA'},
      {apcCd: '701', apcNm: 'Exon?ration totale TVA, OHADA et TCI'},
      {apcCd: '702', apcNm: 'Exon?ration TVA produits SPM'},
      {apcCd: '702', apcNm: 'Exon?ration TVA produits SPM'},
      {apcCd: '702', apcNm: 'SPM : Exon?ration TVA et Taux r?duit 5% DDI'},
      {apcCd: '703', apcNm: 'Exon?ration DAC sur concentr? de vin FERMENCAM'},
      {apcCd: '703', apcNm: 'Exon?ration DAC pour FERMENCAM'},
      {apcCd: '703', apcNm: 'Exon?ration DAC sur concentr? de vin FERMENCAM'},
      {apcCd: '704', apcNm: 'SAFCA : Exon?ration TVA et Pr?compte'},
      {apcCd: '705', apcNm: 'PANZANI : Exon?ration TVA et Pr?compte'},
      {apcCd: '706', apcNm: 'MANU CYCLE : Exon?ration TVA'},
      {apcCd: '707', apcNm: 'Taux DDI ? 5%, Exon?ration TVA et Pr?compte'},
      {apcCd: '708', apcNm: 'ASSOBACAM : Exon?ration TVA'},
      {apcCd: '708', apcNm: 'ASSOBACAM : EXO TVA & DDI ? 5%'},
      {apcCd: '708', apcNm: 'ASSOBACAM : EXO TVA & DDI ? 5%'},
      {apcCd: '709', apcNm: '?????????????????'},
      {apcCd: '709', apcNm: 'ADER : Exon?ration TVA et Pr?compte'},
      {apcCd: '710', apcNm: 'Exon?ration TVA et DDI ? 50%'},
      {apcCd: '711', apcNm: 'Exon?ration TVA et VI ? 50%'},
      {apcCd: '712', apcNm: 'Exo TVA et Exo DDI de 95%'},
      {apcCd: '713', apcNm: 'EXONERATION TVA ET VI A 70%'},
      {apcCd: '714', apcNm: 'Exon?ration Droits et Taxes sauf TVA'},
      {apcCd: '715', apcNm: 'Exon?ration TVA et Valeur imposable ? 60%'},
      {apcCd: '800', apcNm: 'APUREMENT DES AT PAR DES AT'},
      {apcCd: 'A05', apcNm: 'ABATTEMENT DE 5% SUR LA VI'},
      {apcCd: 'A05', apcNm: 'ABATTEMENT DE 5% SUR LA VI'},
      {apcCd: 'A05', apcNm: 'ABATTEMENT DE 5% SUR LA VI'},
      {apcCd: 'A10', apcNm: 'ABATTEMENT DE 10% SUR LA VI'},
      {apcCd: 'A10', apcNm: 'ABATTEMENT DE 10% SUR LA VI'},
      {apcCd: 'A10', apcNm: 'ABATTEMENT DE 10% SUR LA VI'},
      {apcCd: 'A15', apcNm: 'ABATTEMENT DE 15% SUR LA VI'},
      {apcCd: 'A15', apcNm: 'ABATTEMENT DE 15% SUR LA VI'},
      {apcCd: 'A15', apcNm: 'ABATTEMENT DE 15% SUR LA VI'},
      {apcCd: 'A20', apcNm: 'ABATTEMENT DE 20% SUR LA VI'},
      {apcCd: 'A20', apcNm: 'ABATTEMENT 20% SUIVANT LOI DES FINANCES 2011 SUR PNEUMATIQUES NEUFS.'},
      {apcCd: 'A20', apcNm: 'ABATTEMENT DE 20% SUR LA VI'},
      {apcCd: 'A20', apcNm: 'ABATTEMENT 20% SUIVANT LOI DES FINANCES 2011 SUR PNEUMATIQUES NEUFS.'},
      {apcCd: 'A20', apcNm: 'ABATTEMENT DE 20% SUR LA VI'},
      {apcCd: 'A20', apcNm: 'ABATTEMENT 20% SUIVANT LOI DES FINANCES 2011 SUR PNEUMATIQUES NEUFS.'},
      {apcCd: 'A20', apcNm: 'ABATTEMENT 20% SUIVANT LOI DES FINANCES 2011 SUR PNEUMATIQUES NEUFS.'},
      {apcCd: 'A21', apcNm: 'ABATTEMENT DE 20% SUR LA VI SUIVANT LOI DE FINANCES 2011'},
      {apcCd: 'A25', apcNm: 'ABATTEMENT DE 25% SUR LA VI'},
      {apcCd: 'A30', apcNm: 'ABATTEMENT DE 30% SUR LA VI'},
      {apcCd: 'A30', apcNm: 'ABATTEMENT DE 30% SUIVANT LOI DES FINANCES 2011 (VEHICULES ET MOTEURS)'},
      {apcCd: 'A30', apcNm: 'ABATTEMENT DE 30% SUIVANT LOI DES FINANCES 2011 (VEHICULES ET MOTEURS)'},
      {apcCd: 'A30', apcNm: 'ABATTEMENT DE 30% SUIVANT LOI DES FINANCES 2011 (VEHICULES ET MOTEURS)'},
      {apcCd: 'A30', apcNm: 'ABATTEMENT DE 30% SUIVANT LOI DES FINANCES 2011 (VEHICULES ET MOTEURS)'},
      {apcCd: 'A30', apcNm: 'ABATTEMENT DE 30% SUR LA VI'},
      {apcCd: 'A30', apcNm: 'ABATTEMENT DE 30% SUR LA VI'},
      {apcCd: 'A31', apcNm: 'ABATTEMENT DE 30% SUR LA VI SUIVANT LOI DE FINANCES 2011'},
      {apcCd: 'A35', apcNm: 'ABATTEMENT DE 35% SUR LA VI'},
      {apcCd: 'A35', apcNm: 'ABATTEMENT DE 35% SUR LA VI'},
      {apcCd: 'A35', apcNm: 'ABATTEMENT DE 35% SUR LA VI'},
      {apcCd: 'A40', apcNm: 'ABATTEMENT DE 40% SUR LA VI'},
      {apcCd: 'A40', apcNm: 'ABATTEMENT DE 40% SUR LA VI'},
      {apcCd: 'A40', apcNm: 'ABATTEMENT DE 40% SUR LA VI'},
      {apcCd: 'A45', apcNm: 'ABATTEMENT DE 45% SUR LA VI'},
      {apcCd: 'A45', apcNm: 'ABATTEMENT DE 45% SUR LA VI'},
      {apcCd: 'A45', apcNm: 'ABATTEMENT DE 45% SUR LA VI'},
      {apcCd: 'A50', apcNm: 'ABATTEMENT DE 50% SUR LA VI'},
      {apcCd: 'A60', apcNm: 'ABATTEMENT DE 60% SUR LA VI'},
      {apcCd: 'AAT', apcNm: 'Autorisation des Admissions Temporaires'},
      {apcCd: 'AAT', apcNm: 'Autorisation des Admissions Temporaires'},
      {apcCd: 'AAT', apcNm: 'Autorisation des Admissions Temporaires'},
      {apcCd: 'ALU', apcNm: 'Exon?ration TVA poue le compte ALUCAM'},
      {apcCd: 'ATR', apcNm: 'Admission Temporaire et DDI ? 5%'},
      {apcCd: 'ATR', apcNm: 'Admission Temporaire et DDI ? 5%'},
      {apcCd: 'ATR', apcNm: 'Admission Temporaire et DDI ? 5%'},
      {apcCd: 'ATT', apcNm: 'Admission temporaire et Exon?ration TVA'},
      {apcCd: 'ATV', apcNm: 'Admission Temporaire et Valeur Transactionnelle'},
      {apcCd: 'AVT', apcNm: 'Application Valeur Transactionnelle'},
      {apcCd: 'AVT', apcNm: 'Application Valeur Transactionnelle'},
      {apcCd: 'AVT', apcNm: 'Application Valeur Transactionnelle'},
      {apcCd: 'C00', apcNm: 'EXONERATION TOTALE DES DROITS D\'ACCISES'},
      {apcCd: 'C50', apcNm: 'TAUX REDUIT DE DROITS D\'ACCISES A 12.5%'},
      {apcCd: 'CAN', apcNm: 'COUPE D\'AFRIQUE DES NATIONS 2016 ET 2019'},
      {apcCd: 'CCI', apcNm: 'Exoneration CCI'},
      {apcCd: 'CCI', apcNm: 'Exoneration CCI'},
      {apcCd: 'CCI', apcNm: 'Exoneration CCI'},
      {apcCd: 'D05', apcNm: 'DECLASSEMENT DDI A 5%'},
      {apcCd: 'D06', apcNm: 'DECLASSEMENT DDI A 5% ET TVA A 0%'},
      {apcCd: 'D07', apcNm: 'DDI A 5% & EXO TOUTES TAXES SAUF RI'},
      {apcCd: 'D10', apcNm: 'DECLASSEMENT DDI A 10%'},
      {apcCd: 'D11', apcNm: 'DECLASSEMENT DDI A 10% ET TVA A 0%'},
      {apcCd: 'D20', apcNm: 'DECLASSEMENT DDI A 20%'},
      {apcCd: 'D21', apcNm: 'DECLASSEMENT DDI A 20% ET TVA A 0%'},
      {apcCd: 'DAV', apcNm: 'DISPENCE AVI'},
      {apcCd: 'DD0', apcNm: 'EXONERATION TOTALE DDI'},
      {apcCd: 'DD0', apcNm: 'EXONERATION TOTALE DDI'},
      {apcCd: 'DD0', apcNm: 'EXONERATION TOTALE DDI'},
      {apcCd: 'DR5', apcNm: 'POUR SONARA, DECLASSEMENT DDI A 5% ET RI A 50000'},
      {apcCd: 'E00', apcNm: 'EXONERATION TOTALE SUR LES DROITS ET TAXES SAUF LA RI'},
      {apcCd: 'E05', apcNm: 'EXONERATION 5% SUR LES DROITS ET TAXES'},
      {apcCd: 'E10', apcNm: 'EXONERATION 10% SUR LES DROITS ET TAXES'},
      {apcCd: 'E15', apcNm: 'EXONERATION 15% SUR LES DROITS ET TAXES'},
      {apcCd: 'E20', apcNm: 'EXONERATION 20% SUR LES DROITS ET TAXES'},
      {apcCd: 'E25', apcNm: 'EXONERATION 25% SUR LES DROITS ET TAXES'},
      {apcCd: 'E30', apcNm: 'EXONERATION 30% SUR LES DROITS ET TAXES'},
      {apcCd: 'E35', apcNm: 'EXONERATION 35% SUR LES DROITS ET TAXES'},
      {apcCd: 'E40', apcNm: 'EXONERATION 40% SUR LES DROITS ET TAXES'},
      {apcCd: 'E45', apcNm: 'EXONERATION 45% SUR LES DROITS ET TAXES'},
      {apcCd: 'E50', apcNm: 'EXONERATION 50% SUR LES DROITS ET TAXES'},
      {apcCd: 'E55', apcNm: 'EXONERATION 55% SUR LES DROITS ET TAXES'},
      {apcCd: 'E60', apcNm: 'EXONERATION 5% SUR LES DROITS ET TAXES'},
      {apcCd: 'E60', apcNm: 'EXONERATION 5% SUR LES DROITS ET TAXES'},
      {apcCd: 'E60', apcNm: 'EXONERATION 60% SUR LES DROITS ET TAXES'},
      {apcCd: 'E65', apcNm: 'EXONERATION 65% SUR LES DROITS ET TAXES'},
      {apcCd: 'E70', apcNm: 'EXONERATION 70% SUR LES DROITS ET TAXES'},
      {apcCd: 'E75', apcNm: 'EXONERATION 75% SUR LES DROITS ET TAXES'},
      {apcCd: 'E80', apcNm: 'EXONERATION 80% SUR LES DROITS ET TAXES'},
      {apcCd: 'E85', apcNm: 'EXONERATION 85% SUR LES DROITS ET TAXES'},
      {apcCd: 'E90', apcNm: 'EXONERATION 90% SUR LES DROITS ET TAXES'},
      {apcCd: 'E95', apcNm: 'EXONERATION 95% SUR LES DROITS ET TAXES'},
      {apcCd: 'EAT', apcNm: 'Autorisation des Admissions Temporaire & Exo Redevance Informatique'},
      {apcCd: 'EDA', apcNm: 'EXONERATION DROITS D\'ACCISES SUR VEHICULE LF 2017'},
      {apcCd: 'EPJ', apcNm: 'Exon?ration TVA sur Papier Journal'},
      {apcCd: 'EPJ', apcNm: 'Exon?ration TVA et DDI sur Papier Journal'},
      {apcCd: 'EPJ', apcNm: 'Exon?ration TVA et DDI sur Papier Journal'},
      {apcCd: 'EPS', apcNm: 'EXONERATION DES PRODUITS PETROLIERS RAFFINES EN STOCK'},
      {apcCd: 'ERI', apcNm: 'Exon?ration Redevance Informatique'},
      {apcCd: 'ERI', apcNm: 'Exon?ration Redevance Informatique'},
      {apcCd: 'ERI', apcNm: 'Exon?ration Redevance Informatique'},
      {apcCd: 'F00', apcNm: 'FRANCHISE TOTALE DES DROITS ET TAXES'},
      {apcCd: 'F00', apcNm: 'FRANCHISE TOTALE DES DROITS ET TAXES'},
      {apcCd: 'F00', apcNm: 'FRANCHISE TOTALE DES DROITS ET TAXES'},
      {apcCd: 'FPP', apcNm: 'FRANCHISE DES PRODUITS PETROLIER SCDP'},
      {apcCd: 'GPS', apcNm: 'LES GRANDS PROJETS STRUCTURANTS'},
      {apcCd: 'LFA', apcNm: 'Calcul TVA et DAC sur la valeur imposable uniquement'},
      {apcCd: 'LPT', apcNm: 'LIQUIDATION PRECOMPTE 10 %'},
      {apcCd: 'PUT', apcNm: 'PLAN D\'URGENCE TRIENNAL'},
      {apcCd: 'TP0', apcNm: 'EXONERATION TVA ET PCT'},
      {apcCd: 'TV0', apcNm: 'EXONERATION TOTALE DE LA TVA'},
      {apcCd: 'TV2', apcNm: 'EXONERATION TVA ET VI A 20%'},
      {apcCd: 'TV5', apcNm: 'EXONERATION TVA ET VI A 25%'},
      {apcCd: 'VOG', apcNm: '????????????'},
      {apcCd: 'VOG', apcNm: 'C.VOGT: Franchise droits & taxes pr mat. didactique labo & biblio'},
      {apcCd: 'VT0', apcNm: 'VALEUR TRANSACTIONNELLE DDI A 0%'},
      {apcCd: 'VT1', apcNm: 'Valeur Transactionnelle et Exon?ration TEC et TVA'},
      {apcCd: 'VT1', apcNm: 'VALEUR TRANSACTIONNELLE DDI A 5%'},
      {apcCd: 'VT1', apcNm: 'Valeur Transactionnelle et Exon?ration TEC et TVA'},
      {apcCd: 'VT2', apcNm: 'Valeur transactionnelle et DDI ? 10%'},
      {apcCd: 'VT2', apcNm: 'Valeur transactionnelle et DDI ? 10%'},
      {apcCd: 'VT2', apcNm: 'Valeur transactionnelle et DDI ? 10%'},
      {apcCd: 'VT2', apcNm: 'VALEUR TRANSACTIONNELLE DDI A 10%'},
      {apcCd: 'VT2', apcNm: 'Valeur transactionnelle et DDI ? 10%'},
      {apcCd: 'VT3', apcNm: 'Valeur transactionnelle et DDI ? 20%'},
      {apcCd: 'VT3', apcNm: 'Valeur transactionnelle et DDI ? 20%'},
      {apcCd: 'VT3', apcNm: 'VALEUR TRANSACTIONNELLE DDI A 20%'},
      {apcCd: 'VT4', apcNm: 'Valeur Transactionnelle, DDI ? 5 et Exo TVA'},
      {apcCd: 'VT4', apcNm: 'Valeur Transactionnelle, DDI ? 5 et Exo TVA'},
      {apcCd: 'VT4', apcNm: 'Valeur Transactionnelle, DDI ? 5 et Exo TVA'},
      {apcCd: 'VT5', apcNm: 'Valeur Transactionnelle et DDI ? 5%'},
      {apcCd: 'VTA', apcNm: 'Application Valeur Transactionnelle & Exon?ration TVA'},
      {apcCd: 'VTA', apcNm: 'VALEUR TRANSACTIONNELE ET TVA A 0%'},
      {apcCd: 'VTA', apcNm: 'Application Valeur Transactionnelle & Exon?ration TVA'},
      {apcCd: 'VTD', apcNm: 'VALEUR TRANSACTIONNELLE DDI A 0% ET TVA A 0%'},
      {apcCd: 'VTE', apcNm: 'Valeur Transactionnelle et Exon?ration TEC'},
      {apcCd: 'VTI', apcNm: 'APPLICATION D\'UNE VALEUR INTERMEDIAIRE'},
      {apcCd: 'ZFE', apcNm: 'Exon?ration R?gime Zone Franche ? l\'exportation'},
      {apcCd: 'ZFR', apcNm: 'EXONERATION REGIME ZONE FRANCHE'}
    ];
  }

  // 은행지점 조회
  public selectBankBranchCd(bankCd: string){
    let rtnList: Array<any> = [];
    if(StringUtil.isNotBlank(bankCd)){
      rtnList = ArrayUtil.filterBy(this.bankBranchCd, 'bankCd', bankCd);
    }
    return rtnList;
  }

  // 거래종류2 조회
  public selectTrans2Cd(trans1Cd: string){
    let rtnList: Array<any> = [];
    if(StringUtil.isNotBlank(trans1Cd)){
      rtnList = ArrayUtil.filterBy(this.trans2Cd, 'trans1Cd', trans1Cd);
    }
    return rtnList;
  }

  // 기존신고서 조회
  public selectSadVo(refNo: string): SadVo{
    const sadVo = new SadVo();
    sadVo.refNo = '1234562017P12345678'; // 참조번호
    sadVo.dclrTpCd = 'IM4'; // 신고유형
    sadVo.dclrOfcCd = 'CMBFS'; // 신고세관
    sadVo.dclrDt = '01/12/2017'; // 신고일자
    sadVo.planCd = 'PAD'; // 통관계획
    sadVo.sadTpCd = 'G'; // 신고유형
    sadVo.itemCnt = 1; // 아이템개수
    sadVo.pkgCnt = 10; // 포장개수
    sadVo.containerYn = 'Y'; // 컨테이너 여부
    sadVo.grossWgt = 100.12; // 총중량
    sadVo.netWgt = 100; // 순중량

    sadVo.consigCntyCd = 'US'; // 운송국가
    sadVo.expCntyCd = 'KR'; // 수출국가
    sadVo.tradeCntyCd = 'FR'; // 무역거래국가
    sadVo.destCntyCd = 'CM'; // 목적지국가
    sadVo.destRegnCd = ''; // 목적지 지역코드

    sadVo.expBizNo = '1230012345'; // 수출자번호
    sadVo.expBizNm = 'LILIS ENERGY, INC.'; // 수출자업체명
    sadVo.expBizAddr = '300 E SONTERRA BLVD STE 1220 SAN ANTONIO, TX 78258 4077'; // 수출자주소
    sadVo.impBizNo = '1230012341'; // 수입자번호
    sadVo.impBizNm = 'FLATIRONS RESOURCES LLC'; // 수입자업체명
    sadVo.impBizAddr = '11080 CIRCLE POINT RD STE 180 WESTMINSTER, CO 80020 2771'; // 수입자주소

    sadVo.payerBizNo = '1230012346'; // 납세자번호
    sadVo.payerBizNm = 'HUDSON INSURANCE COMPANY'; // 납세자업체명
    sadVo.payerBizAddr = '100 WILLIAM ST FL 5 NEW YORK, NY 10038 5044'; // 납세자주소
    sadVo.payerTelNo = '1231231234'; // 납세자전화번호
    sadVo.payerEmail = 'test@gmail.com'; // 납세자이메일

    sadVo.deliveryCondCd = 'FCA'; // 인도조건
    sadVo.deliveryPlaceCd = '02011178'; // 인도장소
    sadVo.invoiceNo = '1234567890'; // 인보이스 번호
    sadVo.invoiceDt = '24/11/2017'; // 인보이스 일자
    sadVo.invoiceTamt = 1000000; // 인보이스총액
    sadVo.invoiceTamtUnit = 'USD'; // 인보이스총액 통화단위
    sadVo.exchangeRate = 604.987; // 환율
    sadVo.payMethodCd = '01'; // 지불방법
    sadVo.payAcountNo = '0000000000000'; // 선용/선납 계좌번호
    sadVo.payBankCd = ''; // 지불은행
    sadVo.payBankBranchCd = ''; // 지불은행지점코드
    sadVo.payBankAcountNo = ''; // 지불은행계좌번호
    sadVo.securityTpCd = ''; // 담보분류유형
    sadVo.securityAcountNo = '1000000001234,1000000003456'; // 담보계좌번호
    sadVo.trans1Cd = ''; // 거래종류1
    sadVo.trans2Cd = ''; // 거래종류2
    sadVo.freightAmt = 10000; // 운임
    sadVo.freightAmtUnit = 'USD'; // 운임통화단위
    sadVo.insurAmt = 10000; // 보험료
    sadVo.insureAmtUnit = 'USD'; // 보험료통화단위
    sadVo.otherAmt = 0; // 기타요금
    sadVo.otherAmtUnit = 'USD'; // 기타요금통화단위
    sadVo.deductAmt = 20000; // 공제요금
    sadVo.deductAmtUnit = 'USD'; // 공제요금통화단위
    sadVo.custumsTamt = 1000000; // 과세기준합계금액
    sadVo.selfAssess = 'N'; // 자가관세평가

    sadVo.transModCd = ''; // 운송수단
    sadVo.transId = ''; // 운송수단 식별번호
    sadVo.transCntyCd = 'US'; // 운송수단 국적
    sadVo.vesselNm = ''; // 선박명
    sadVo.crn = ''; // 화물관리번호
    sadVo.blNo = ''; // B/L 번호
    sadVo.arrivalDt = ''; // 도착일자
    sadVo.blPartialYn = 'N'; // 분할통관여부
    sadVo.shipPlace = ''; // 선적장소
    sadVo.containerCnt = 0; // 컨테이너 개수
    sadVo.dischargePlace = ''; // 하역장소
    sadVo.dischargeDt = ''; // 하역일자
    sadVo.entryExitOffice = ''; // 반입/반출 사무소
    sadVo.goodLocation = ''; // 물품장치장소
    sadVo.warehouse = '02011178'; // 보세구역부호
    sadVo.preWarehouse = '02011219'; // 이전 보세구역부호
    sadVo.periodCnt = 0; // 기간(일수)

    const itemVo = new ItemVo();
    itemVo.chkSel = false; // 그리드 선택여부
    itemVo.itemNo = '1'; // 아이템 번호
    itemVo.commodityCd = '02075431'; // 품목코드
    itemVo.originCd = 'KR'; // 원산지
    itemVo.cpc = 4000000; // CPC
    itemVo.txPrcAmt = 4000000; // 과세기준가격

    itemVo.commodityNat = '123-456-7890'; // 품목코드(국내표준)
    itemVo.markNumber1 = '12345'; // Mark and Numbers1
    itemVo.markNumber2 = '67890'; // Mark and Numbers2
    itemVo.markNumberNu = 'N'; // Mark and Numbers N/U(신품중고물품코드)
    itemVo.epcCd = '1021'; // 세관절차코드(EPC)
    itemVo.apcCd = '220'; // 세관절차코드(APC)
    itemVo.brandNm = 'Brand Name Fresh'; // 브랜드명
    itemVo.preferCd = 'CEDAO'; // 특혜코드
    itemVo.valMethodCd = 'B'; // 가격결정방법

    itemVo.preSadNo = ''; // 이전절차 SAD 번호
    itemVo.preSadDt = ''; // 이전절차 SAD 일자
    itemVo.preSadItemNo = ''; // 이전절차 SAD 아이템번호
    itemVo.partialItemYn = 'N'; // 항목분할여부
    itemVo.baseDuty = ''; // 관세기준
    itemVo.quantity = 10; // 수량
    itemVo.measureUnit = 'BID'; // 측정 단위
    itemVo.grossWeight = 1000; // 총중량
    itemVo.netWeight = 1000; // 순중량
    itemVo.pkgCnt = 10; // 포장개수
    itemVo.pkgUnit = 'BALLE'; // 포장단위
    itemVo.customXaf = 4000000; // 과세기준가격(XAF)
    itemVo.customUsd = 1000000; // 과세기준가격(USD)
    itemVo.vehicleYn = 'N'; // 자동차여부
    itemVo.chassisNo = ''; // 샤시번호
    itemVo.vehicleBrand = ''; // 자동차 브랜드
    itemVo.vehicleColor = ''; // 색상
    itemVo.vehicleModel = ''; // 자동차 모델
    itemVo.firstEntryDt = ''; // 첫 운행일자
    itemVo.placeCnt = 0; // 좌석 수

    const modelVo = new ModelVo();
    modelVo.chkSel = false; // 선택여부
    modelVo.itemNo = '1'; // 아이템 번호
    modelVo.modelNo = '1'; // 모델 번호
    modelVo.modelNm = 'Model Specifiction Name'; // 모델/규격명
    modelVo.cmpNm = 'Model Component'; // 성분
    modelVo.qnt = 5400; // 수량
    modelVo.measureUnit = 'BID'; // 측정단위
    modelVo.unitPrcAmt = 0.00093; // 단위가격
    modelVo.itemInvAmt = 50; // 아이템 인보이스 가격

    itemVo.modelList.push(modelVo);

    sadVo.itemList.push(itemVo);

    return sadVo;
  }

  /**
   * sadVo 조회
   */
  public insertSadVo(searchVO: SadVo){
    return this.cmmGateway.post('test/selectSadVo.do', searchVO);
  }



}
