import type { UniversityYearCutoffRecord } from './beijing2025Cutoffs';

/**
 * 2026 年京外 33 所高校在京官方投档线（Part 2：swjtu .. westlake）
 * 数据口径：2026 年北京教育考试院（bjeea.cn）正式公布的《2026年北京市高招本科普通批/提前批录取投档线》
 */
export const BEIJING_2026_CUTOFFS_EXTRA_2: Record<
  string,
  UniversityYearCutoffRecord
> = {
  // 34. 西南交通大学
  swjtu: {
    universityId: 'swjtu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 西南交大全线走强：01 组 626 分（较 2025 涨 8 分），02/03 组 621 分，04 中外合办 592 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 626,
        includedMajors: '茅以升学院、交通运输（A+）、电气工程、计算机、人工智能等王牌组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组 / 03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 621,
        includedMajors: '车辆工程、电子信息、机械、土木与常规主力工科组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 592,
        includedMajors: '西南交大-利兹学院等中外合作办学工科项目',
        tag: '中外合办',
      },
    ],
  },

  // 35. 合肥工业大学
  hfut: {
    universityId: 'hfut',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 合工大 03 主力物化组涨至 613 分（较 2025 涨 9 分），04/05 中外合办约 582 分，02 政治组 580 分，01 物理组 574 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 613,
        includedMajors: '车辆工程、计算机、人工智能、微电子、电气、机械、仪器科学等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04/05组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 582,
        includedMajors: '中外合作办学项目（约 582 分）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 580,
        includedMajors: '思想政治教育等限政治方向',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 574,
        includedMajors: '管理科学与工程（A类）、信息管理、大数据管理（限物理）',
        tag: '普通',
      },
    ],
  },

  // 36. 苏州大学
  suda: {
    universityId: 'suda',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 苏州大学 5 组全量公开：02 物化 623 分、03 物化 619 分、01 不限 615 分、04 政史地 613 分、05 中外合办 595 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 623,
        includedMajors: '临床医学（5+3一体化/五年制）、放射医学、计算机、人工智能等核心组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 619,
        includedMajors: '电子信息、材料、光电、化学、药学等常规理工组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 615,
        includedMajors: '法学（王健法学院王牌）、金融学、会计学、汉语言文学、新闻传播等',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '政+史+地',
        minScore: 613,
        includedMajors: '历史学、政治学与人文特色方向',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 595,
        includedMajors: '中外合作办学（计算机/金融数学合作方向）',
        tag: '中外合办',
      },
    ],
  },

  // 37. 东华大学
  dhu: {
    universityId: 'dhu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 东华大学高度稳定：01 不限组 614 分（与 2025 完全一致）、02 物化组 604 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 614,
        includedMajors: '金融学、会计学、法学、时尚传播、工业设计等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        includedMajors: '纺织工程（A+）、材料科学、计算机、人工智能、电子信息、机械等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 38. 江南大学
  jiangnan: {
    universityId: 'jiangnan',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 江南大学 05 物化组升至 605 分，03 食品/生物王牌组 600 分，02 政治组 597 分，04 物化组 596 分。',
    groups: [
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 605,
        includedMajors: '计算机科学与技术、人工智能、物联网工程等热门信息工科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 600,
        includedMajors: '食品科学与工程（A+全球顶尖）、生物工程、发酵工程等王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 597,
        includedMajors: '思想政治教育等限政治方向',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 596,
        includedMajors: '机械、化工、材料、纺织与环境等常规工科组',
        tag: '普通',
      },
    ],
  },

  // 39. 大连海事大学
  dlmu: {
    universityId: 'dlmu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 大连海事 5 组全量公开：04 中外合办不限组 602 分，03 物化组 597 分，05 中外合办物化 590 分，01 不限 580 分，02 物理 571 分。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 602,
        includedMajors: '中外合作办学（休斯顿国际学院/法学与商科合作方向）',
        tag: '中外合办',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 597,
        includedMajors: '计算机、人工智能、电子信息、通信工程、自动化等主流信息工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 590,
        includedMajors: '休斯顿国际学院中外合作办学（机械/土木/电子工程）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 580,
        includedMajors: '法学（海商法全国顶尖）、国际经济与贸易、物流管理等',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 571,
        includedMajors: '交通运输、物流工程、信息管理（限物理）',
        tag: '普通',
      },
    ],
  },

  // 40. 长安大学
  chd: {
    universityId: 'chd',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 长安大学工科全线上涨：03 核心物化组突破 601 分（较 2025 涨 9 分），04 物化组 595 分，02 物理组 588 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 601,
        includedMajors: '道路桥梁与渡河工程、车辆工程、计算机、自动化等王牌工科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 595,
        includedMajors: '土木、地质、建筑、新能源与常规理工组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 588,
        includedMajors: '工程管理、物流工程、信息管理（限物理）',
        tag: '普通',
      },
    ],
  },

  // 41. 上海大学
  shu: {
    universityId: 'shu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 上海大学 01 不限组 616 分（约 8958 名），02 物化组 609 分（约 10518 名），03 中外合办 602 分（约 12184 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 616,
        minRank: 8958,
        includedMajors: '经济管理类、法学、新闻传播、人文社科类（大类通识培养）',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 609,
        minRank: 10518,
        includedMajors: '钱伟长学院/计算机、人工智能、微电子、通信、机械自动化等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 602,
        minRank: 12184,
        includedMajors: '悉尼工商学院 / 中外合作办学项目',
        tag: '中外合办',
      },
    ],
  },

  // 42. 福州大学
  fzu: {
    universityId: 'fzu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 福州大学 02 物化主力组涨至 604 分（较 2025 涨 5 分），01 不限组 579 分（580 分段读 211 优选）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        includedMajors: '化学（A-）、电气工程、计算机、人工智能、微电子、土木工程等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 579,
        includedMajors: '经济管理、法学、外语等不限选科专业组',
        tag: '普通',
      },
    ],
  },

  // 43. 暨南大学
  jnu: {
    universityId: 'jnu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 暨南大学 02 不限组 608 分，03 物化组 604 分，04 物化组 599 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 608,
        includedMajors: '新闻传播学类（王牌）、金融学、会计学、法学、汉语言文学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        includedMajors: '计算机、人工智能、电子信息、药学、临床医学等核心理工医',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 599,
        includedMajors: '生物医药、材料与常规物化理工组',
        tag: '普通',
      },
    ],
  },

  // 44. 深圳大学
  szu: {
    universityId: 'szu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 深圳大学热门组持续走高：02 组 627 分、04 组 623 分、03 中外合办 611 分、01 不限组 601 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限 / 核心',
        minScore: 627,
        includedMajors: '金融科技、法学、经济学与高分拔尖特色班方向',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '化学/物化',
        minScore: 623,
        includedMajors: '计算机科学与技术（腾班）、人工智能、微电子、临床医学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 611,
        includedMajors: '中外合作办学项目',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 601,
        includedMajors: '新闻传播、建筑与设计、人文社科常规不限组',
        tag: '普通',
      },
    ],
  },

  // 45. 华东政法大学
  ecupl: {
    universityId: 'ecupl',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 华东政法 01 普通批不限组 629 分，长三角顶级法学与涉外法治通道。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 629,
        includedMajors: '法学（涉外法治/金融法/知识产权等王牌方向）、政治学、经管等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 46. 中南财经政法大学
  zuel: {
    universityId: 'zuel',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 中南财大 3 组全量公开：01 不限主力组 620 分，03 中外合办 618 分，02 物化组 606 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 620,
        includedMajors: '法学（五院四系）、会计学、财政学、金融学、经济学等绝对王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 618,
        includedMajors: '中外合作办学项目（法学/金融方向）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        includedMajors: '计算机、人工智能、数据科学与金融科技（限物化）',
        tag: '普通',
      },
    ],
  },

  // 47. 东北财经大学
  dufe: {
    universityId: 'dufe',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线汇总',
    highlightNote:
      '2026 东北财经在京普通批不限与物理组分布在 578–595 分区间，580–595 分段读强财经名校极具性价比。',
    groups: [
      {
        groupCode: '不限/主力组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 595,
        includedMajors: '会计学、财务管理、金融学、财政学、经济学等王牌财经专业',
        tag: '王牌/实验班',
      },
      {
        groupCode: '物理/其余组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 578,
        includedMajors: '金融工程、经济统计学、大数据管理与量化财经（限物理）',
        tag: '普通',
      },
    ],
  },

  // 48. 上海外国语大学
  sisu: {
    universityId: 'sisu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 上外 3 组全量公开：03 政治组 621 分，01 不限组 618 分，02 不限组 611 分（较 2025 回调 7–8 分，捡漏窗口打开）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 621,
        includedMajors: '国际政治、外交学、国际组织与全球治理（限政治）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 618,
        includedMajors: '翻译、英语、法学、国际经济与贸易、新闻传播等主力组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 611,
        includedMajors: '小语种及常规不限选科专业组',
        tag: '普通',
      },
    ],
  },

  // 49. 中国美术学院
  caa: {
    universityId: 'caa',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 中国美院普通文化课本科批 01 不限组 580 分（不走艺考校考）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 580,
        includedMajors: '艺术史论、艺术管理、工业设计（普通文化课直录方向）',
        tag: '普通',
      },
    ],
  },

  // 50. 中国药科大学
  cpu: {
    universityId: 'cpu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 中国药大 01 主力物化药学组升至 605 分，02 中外合办物化组 594 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 605,
        includedMajors: '药学（A+）、临床药学、药物制剂、生物制药、孟目的学院拔尖班等',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 594,
        includedMajors: '中外合作办学（药学/生物制药合作项目）',
        tag: '中外合办',
      },
    ],
  },

  // 51. 南方医科大学
  smu: {
    universityId: 'smu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 南方医 01 核心临床/口腔组大涨至 630 分（较 2025 涨 14 分）；02 组出现罕见断档触及本科线 429 分（不可作为常态参考）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 630,
        includedMajors: '临床医学（八年制/卓越创新班/五年制）、口腔医学、麻醉学等核心医学',
        tag: '医学',
      },
      {
        groupCode: '02组(断档)',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 429,
        includedMajors: '预防医学/医学技术等（2026 出现偶发断档至本科线，常态约 600 分）',
        tag: '医学',
      },
    ],
  },

  // 52. 温州医科大学
  wmu: {
    universityId: 'wmu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 温医大 02 阿尔伯塔中外合办 585 分（外语须 ≥ 120 分），01 常规物化组 583 分，较 2025 降约 15 分，学眼科/临床性价比极高。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        includedMajors: '阿尔伯塔学院中外合作办学（临床/口腔/精神医学，外语 ≥ 120 分）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 583,
        includedMajors: '眼视光医学（全国第一）、临床医学、口腔医学、药学等',
        tag: '医学',
      },
    ],
  },

  // 53. 中国医科大学
  cmu: {
    universityId: 'cmu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 中国医大 02 物化主力临床组 599 分，03 中外合办物化组 518 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 599,
        includedMajors: '临床医学（红医班/5+3一体化/五年制）、口腔医学、医学影像学等',
        tag: '医学',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 518,
        includedMajors: '中英联合学院中外合作办学（药学/生物制药方向）',
        tag: '中外合办',
      },
    ],
  },

  // 54. 重庆医科大学
  cqmu: {
    universityId: 'cqmu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 重医大 01 临床/儿科主力组 581 分，02 中外合办 574 分（外语须 ≥ 120 分），稳居 580 分段临床优选。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 581,
        includedMajors: '临床医学（5+3一体化/五年制）、儿科学（全国王牌）、口腔医学等',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 574,
        includedMajors: '中外合作办学（临床/生物医学方向，外语 ≥ 120 分）',
        tag: '中外合办',
      },
    ],
  },

  // 55. 华中师范大学
  ccnu: {
    universityId: 'ccnu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 华中师大 4 组全量公开：03 政治组 605 分（11428 名）、01 不限组 604 分（11689 名）、04 物化组 602 分（12184 名）、02 物理组 595 分（13877 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 605,
        minRank: 11428,
        includedMajors: '政治学（A+）、思想政治教育、国际政治等王牌方向',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 604,
        minRank: 11689,
        includedMajors: '汉语言文学、教育学、历史学、法学、经济学、英语等主力不限组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 602,
        minRank: 12184,
        includedMajors: '计算机、人工智能、化学、生物科学等理工组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 595,
        minRank: 13877,
        includedMajors: '数学、物理学、信息管理、心理学等（限物理）',
        tag: '普通',
      },
    ],
  },

  // 56. 东北师范大学
  nenu: {
    universityId: 'nenu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线汇总',
    highlightNote:
      '2026 东北师大普通批最低投档门槛 563 分起（国家公费师范生另在提前批招生）。',
    groups: [
      {
        groupCode: '普通批最低门槛组',
        batch: '本科普通批',
        subjectReq: '不限 / 物+化',
        minScore: 563,
        includedMajors: '非公费普通本科专业组（数学、物理、汉语言文学、教育学、地理等）',
        tag: '普通',
      },
    ],
  },

  // 57. 陕西师范大学
  snnu: {
    universityId: 'snnu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 陕师大 02 历史组 611 分，03 物化组 585 分（较 2025 理工门槛涨 8 分）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 611,
        includedMajors: '历史学、汉语言文学等人文师范王牌方向（限历史）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        includedMajors: '数学、物理学、化学、计算机、食品与生命科学等理工方向',
        tag: '普通',
      },
    ],
  },

  // 58. 西南大学
  swu: {
    universityId: 'swu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 西南大学 4 组全量公开：03 历史组 612 分、05 物化组 597 分、02 不限组 593 分、04 物化组 592 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 612,
        includedMajors: '历史学、汉语言文学等相关限历史方向',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 597,
        includedMajors: '计算机、人工智能、电子信息与优势工理组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 593,
        includedMajors: '心理学（A-王牌）、教育学、法学、经济学、外语等不限组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 592,
        includedMajors: '农学/蚕学、食品、生物科学、药学等常规物化组',
        tag: '普通',
      },
    ],
  },

  // 59. 南京师范大学
  njnu: {
    universityId: 'njnu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线汇总',
    highlightNote:
      '2026 南京师大普通批最低投档门槛约 581 分（地理/汉语言/法学等热门组高于此底线）。',
    groups: [
      {
        groupCode: '普通批最低门槛组',
        batch: '本科普通批',
        subjectReq: '不限 / 物+化',
        minScore: 581,
        includedMajors: '计算机、电气、生物工程、教育学、法学、地理科学等本科专业',
        tag: '普通',
      },
    ],
  },

  // 60. 华南师范大学
  scnu: {
    universityId: 'scnu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 华南师大 02 物理组 602 分，01 不限组 578 分（580 分左右进珠三角头号师范 211）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 602,
        includedMajors: '数学、物理学、心理学（理科方向）、信息管理与光电等（限物理）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 578,
        includedMajors: '心理学（A+）、教育学、汉语言文学、法学、经济学、外语等',
        tag: '普通',
      },
    ],
  },

  // 61. 南京农业大学
  njau: {
    universityId: 'njau',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 南京农大 02 物化组升至 585 分（16545 名），01 不限组 571 分（20457 名），570–585 分段稳进南京 211。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        minRank: 16545,
        includedMajors: '生物科学、动物医学、食品科学、计算机、人工智能、植物保护等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 571,
        minRank: 20457,
        includedMajors: '农林经济管理（A+）、金融学、会计学、土地资源管理、法学等',
        tag: '普通',
      },
    ],
  },

  // 62. 华中农业大学
  hzau: {
    universityId: 'hzau',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 华中农大 3 组全量公开：02 物理组 590 分、03 物化组 587 分、01 不限组 562 分（562 分捡漏 211）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 590,
        includedMajors: '信息管理、大数据管理、金融与工程管理（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 587,
        includedMajors: '生物信息学、计算机、人工智能、食品科学、动物医学、生命科学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 562,
        includedMajors: '经济学类、工商管理类、法学、广告学等不限选科组',
        tag: '普通',
      },
    ],
  },

  // 63. 南京信息工程大学
  nuist: {
    universityId: 'nuist',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 南信大普通批主力物化组约 602 分，中外合办（雷丁学院）约 597 分，大气科学+计算机双一流强校。',
    groups: [
      {
        groupCode: '主力物化组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 602,
        includedMajors: '大气科学（A+全国第一）、计算机、人工智能、电子信息等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '中外合办组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 597,
        includedMajors: '雷丁学院中外合作办学（大气/数据科学/应用化学等中英双学位）',
        tag: '中外合办',
      },
    ],
  },

  // 64. 郑州大学
  zzu: {
    universityId: 'zzu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 郑州大学 4 组全量公开：03 物化组 603 分、04 物化组 602 分、01 不限组 588 分、02 物理组 568 分。',
    groups: [
      {
        groupCode: '03组 / 04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 602,
        maxScore: 603,
        includedMajors: '临床医学（5+3一体化/五年制）、计算机、人工智能、化学、材料等（03 组 603 / 04 组 602）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 588,
        includedMajors: '法学、经济学、新闻传播、考古学、历史学等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 568,
        includedMajors: '信息管理与工程管理类（限物理）',
        tag: '普通',
      },
    ],
  },

  // 65. 香港中文大学(深圳)
  cuhksz: {
    universityId: 'cuhksz',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）提前批 A 段投档线',
    highlightNote:
      '2026 港中深提前批 A 段：07 物化组 641 分、06 不限组 639 分，不占普通批志愿，全英文书院制顶校。',
    groups: [
      {
        groupCode: '07组',
        batch: '本科提前批A段',
        subjectReq: '物+化',
        minScore: 641,
        includedMajors: '数据科学/理工/人工智能/金融工程/临床医学等理工医试验班（全英文）',
        tag: '提前批',
      },
      {
        groupCode: '06组',
        batch: '本科提前批A段',
        subjectReq: '不限',
        minScore: 639,
        includedMajors: '经管学院（金融/经济/会计）、人文社科学院试验班（全英文授课）',
        tag: '提前批',
      },
    ],
  },

  // 66. 西湖大学
  westlake: {
    universityId: 'westlake',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 西湖大学本科招生简章公告',
    highlightNote:
      '2026 年西湖大学本科招生扩展至“七省二市”（浙江、上海、江苏、河南、广东、重庆、山东、安徽、江西，其中安徽统招最低 675 分、重庆/河南 670 分），2026 年尚未向北京市投放普通批统招计划，北京考生请关注其最新年度招生简章动态。',
    groups: [],
  },
};
