import { WijmoUtil } from 'cmm-lib';

/**
 * !== Grid009 Excel Layout ==!
 * Jeong SeungJin
 */
export class SampleXls {
  
  public static importLayout_DS = [
    {header: 'D01',  binding: 'id'},
    {header: 'D02',  binding: 'textCol'},
    {header: 'D03',  binding: 'numCol', dataType: 'Number'},
    {header: 'D04',  binding: 'perCol', dataType: 'Number'},
    {header: 'D05',  binding: 'codeCol'},
    {header: 'D06',  binding: 'codeCol'}
  ];

  public static importLayout_CS = [
    {header: 'C01',  binding: 'comnCd', dataType: 'String'},
    {header: 'C02',  binding: 'comnCdNm'},
    {header: 'C03',  binding: 'cdDesc'},
    {header: 'C04',  binding: 'useYn'},
    {header: 'C05',  binding: 'frstRgsrDttm'},
    {header: 'C06',  binding: 'frstRegstId'},
    {header: 'C07',  binding: 'pageIndex'},
    {header: 'C08',  binding: 'uprComnCd'}
  ];

  public static importLayout_MS = [
    {header: 'M1', binding: 'rnum'},
    {header: 'M2', binding: 'comnCd'},
    {header: 'M3', binding: 'cdVdval'},
    {header: 'M4', binding: 'cdVdvalNm'},
    {header: 'M5', binding: 'frstRegstId'},
    {header: 'M6', binding: 'frstRgsrDttm'},
    {header: 'M7', binding: 'lastChprId'},
    {header: 'M8', binding: 'lastChgDttm'},
    {header: 'M9', binding: 'useYn'},
    {header: 'M10', binding: 'pageSize', dataType: 'Number'}
  ];

  public static exportLayout_CS = [
    {header: 'L_LWPR_TP',   binding: 'comnCd',       width: 80, align: 'center'},
    {header: 'L_COMN_CD_NM',binding: 'comnCdNm',     width: 200, align: 'left'},
    {header: 'L_COMN_CD_DESC', binding: 'cdDesc',    width: 200, align: 'right'},
    {header: 'L_USE_YN',    binding: 'useYn',        width: 100, align: 'right'},
    {header: 'L_RGSR_DT',   binding: 'frstRgsrDttm', width: 100, align: 'center'},
    {header: 'L_REGST',     binding: 'frstRegstId',  width: 100, align: 'center'}
  ];

  public static exportGroupLayout_CS = [
    {header: 'CODE ID', binding: 'comnCd', width: 100, align: 'center'},
    {header: 'L_TRNR_TIN', columns: [
      {header: 'L_RCPN_TRSM_TP', binding: 'comnCdNm', width: 100},
      {header: 'L_PNLT_LVY', binding: 'cdDesc', width: 200}
    ]},
    {header: 'USE OPTION', columns: [
      {header: 'CL CODE', binding: 'bsopClsfCd', width: 50},
      {header: 'USE AT', binding: 'useYn', width: 50}
    ]},
    {header: 'REGISTER ID', binding: 'frstRegstId', width: 100},
    {header: 'REGIST DATE', binding: 'frstRgsrDttm', width: 100}
  ];

  public static exportLayout_DS = [
    {header: 'L_ID',    binding: 'id',      width: 38, align: 'center'},
    {header: 'L_BRNG',  binding: 'textCol', width: '*', align: 'left'},
    {header: 'NUMBER',  binding: 'numCol',  width: '*', align: 'right'},
    {header: 'PERCENT', binding: 'perCol',  width: '*', align: 'right'},
    {header: 'CODE',    binding: 'codeCol', width: '*', align: 'center'},
    {header: 'LABEL',   binding: 'codeCol', width: '*', align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0009')}
  ];

  public static exportMultiRowLayout_DS = [
    { cells: [
      { header: 'L_TRNR_TIN',  binding: 'id',    width: 100, align: 'center' }
    ]},
    { cells: [
      { header: 'L_RCPN_TRSM_TP', binding: 'textCol', width: 80, align: 'center' },
      { header: 'L_PNLT_LVY',  binding: 'perCol', width: 80, align: 'center' }
    ]},
    { cells: [
      { header: 'NUMBER',     binding: 'numCol', width: 100, align: 'center' },
      { header: 'FORMAT NUM', binding: 'numCol', width: 100, align: 'center', mask: '9999', dataType: 'Number' }
    ]},
    { cells: [
      { header: 'CODE',    binding: 'codeCol', width: 80, align: 'center' },
      { header: 'LABEL',   binding: 'codeCol', width: 80, align: 'center' }
    ]}
  ];

  /*public static exportLayout_exfm = [
    {header: 'L_BL_NO',               binding: 'blNo',              width: 100, align: 'center'},
    {header: 'L_EXFM_TP',             binding: 'expFfmnTpCd',       width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('CAR_0040')},
    {header: 'L_EXFM_NO',             binding: 'expFfmnNo',         width: 100, align: 'left'},
    {header: 'L_EXP_CMDT_BRNG_RQNO',  binding: 'expCmdtBrngPermNo', width: 100, align: 'left'},
    {header: 'L_DIVD_SHPM_YN',        binding: 'divdShpmYn',        width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
    {header: 'L_DIVD_SHPM_DGCNT',     binding: 'divdShpmDgcnt',     width: 100, align: 'center'},
    {header: 'L_DIVD_SHPM_LAST_YN',   binding: 'divdShpmLastYn',    width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('COM_0016')},
    {header: 'L_PCKG_GCNT',           binding: 'pckgGcnt',          width: 100, align: 'right', format : 'n0'},
    {header: 'L_PCKG_UT',             binding: 'pckgUtCd',          width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('CAR_0021', 'CODELABEL')},
    {header: 'L_TTWG',                binding: 'ttwg',              width: 100, align: 'right', format : 'n0'}
  ];

  public static exportLayout_cntr = [
    {header: 'L_BL_NO',       binding: 'blNo',       width: 100, align: 'center'},     // B/L번호
    {header: 'L_CNTR_NO',     binding: 'cntrNo',     width: 100, align: 'center'},     // 컨테이너번호
    {header: 'L_CNTR_TP',     binding: 'cntrTpCd',   width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('CAR_0020', 'CODELABEL')},     // 컨테이너구분
    {header: 'L_PCKG_GCNT',   binding: 'pckgGcnt',   width: 100, align: 'right', format : 'n0'},     // 포장개수
    {header: 'L_PCKG_UT',     binding: 'pckgUtCd',   width: 100, align: 'center', dataMap: WijmoUtil.buildDataMap('CAR_0021', 'CODELABEL')},     // 포장단위코드
    {header: 'L_ECNTR_WGHT',  binding: 'ecntrWght',  width: 100, align: 'right', format : 'n0'},     // 공컨테이너중량 (kg)
    {header: 'L_TTWG',        binding: 'ttwg',       width: 100, align: 'right', format : 'n0'},     // 총중량 (kg)
    {header: 'L_SEAL_NO1',    binding: 'sealNo1',    width: 100, align: 'center'},     // 봉인번호1
    {header: 'L_SEAL_NO2',    binding: 'sealNo2',    width: 100, align: 'center'},     // 봉인번호2
    {header: 'L_SEAL_NO3',    binding: 'sealNo3',    width: 100, align: 'center'},     // 봉인번호3
    {header: 'L_SEAL_CHPN1',  binding: 'sealChpn1',  width: 100, align: 'center'},     // 봉인담당자1
    {header: 'L_SEAL_CHPN2',  binding: 'sealChpn2',  width: 100, align: 'center'},     // 봉인담당자2
    {header: 'L_SEAL_CHPN3',  binding: 'sealChpn3',  width: 100, align: 'center'}      // 봉인담당자3
  ];

  public static exportLayout_trlr = [
    {header: 'L_BL_NO',       binding: 'blNo',      width: 100, align: 'center'},     // B/L번호
    {header: 'L_CHSS_NO',     binding: 'chssNo',    width: 100, align: 'center'},     // 차대번호
    {header: 'L_VHCL_RGSR_NO',binding: 'vhclRgsrNo',width: 100, align: 'center'},     // 차량등록번호
    {header: 'L_STSZ',        binding: 'trlrStsz',  width: 100, align: 'center'}      // 제조사
  ];

  public static exportLayout_trn = [
    {header: 'L_BL_NO',   binding: 'blNo',      width: 100, align: 'center'},
    {header: 'L_TRN_NO',  binding: 'trnRgsrNo', width: 100, align: 'center'},
    {header: 'L_WGN_NO',  binding: 'wgnNo',     width: 100, align: 'center'},
    {header: 'L_WGN_TP',  binding: 'wgnType',   width: 100, align: 'center'} 
  ];

  public static exportLayout_vhcl = [
    {header: 'L_BL_NO',         binding: 'blNo',         width: 100, align: 'center'},     // B/L번호
    {header: 'L_CHSS_NO',       binding: 'chssNo',       width: 100, align: 'center'},     // 차대번호
    {header: 'L_VHCL_RGSR_NO',  binding: 'vhclRgsrNo',   width: 100, align: 'center'},     // 차량등록번호
    {header: 'L_MNUR',          binding: 'vhclMnurCd',   width: 100, align: 'center'},     // 제조사
    {header: 'L_MDL',           binding: 'vhclMdlCd',    width: 100, align: 'center'},     // 모델
    {header: 'L_VHCL_KND',      binding: 'vhclKndNm',    width: 100, align: 'center'},     // 차량종류
    {header: 'L_MNFC_YY',       binding: 'vhclMnfcYy',   width: 100, align: 'center'},     // 제조년도
    {header: 'L_ENGN_CLND_GCNT',binding: 'engnClndGcnt', width: 100, align: 'center'},     // 엔진기통개수
    {header: 'L_TTWG',          binding: 'vhclTotlWght', width: 100, align: 'right', format : 'n0'}      // 차량총중량
  ];*/

}
