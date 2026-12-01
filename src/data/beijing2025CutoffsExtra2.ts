import type { UniversityYearCutoffRecord } from './beijing2025Cutoffs';

/**
 * 2025 年京外 36 所 211 / 双一流 / 新型研究型高校在京真实投档线（Part 2：hrbeu .. westlake）
 * 数据口径：2025 年北京教育考试院本科普通批/提前批投档线及各高校官方招录公开数据
 */
export const BEIJING_2025_CUTOFFS_EXTRA_2: Record<
  string,
  UniversityYearCutoffRecord
> = {
  // 44. 哈尔滨工程大学
  hrbeu: {
    universityId: 'hrbeu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '国防七子“哈工程”在京热度高：校本部 10 个普通物化组分层细至 628–645 分（最高 05 组 645 分 / 3841 名），中外合办 579–602 分。',
    groups: [
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 645,
        minRank: 3841,
        includedMajors: '未来技术/陈赓班、计算机与人工智能拔尖方向等校内最高分组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03/09组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 642,
        minRank: 4245,
        includedMajors: '电子信息类、信息与通信工程、水声工程、自动化等王牌工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '08/10组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 639,
        minRank: 4674,
        includedMajors: '核工程与核技术、船舶与海洋工程、智能制造等优势特色组',
        tag: '普通',
      },
      {
        groupCode: '06/07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 638,
        minRank: 4834,
        includedMajors: '能源动力、航空航天、光电信息等主力工科组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 633,
        minRank: 5597,
        includedMajors: '数学、物理、力学等理科工科交叉组',
        tag: '普通',
      },
      {
        groupCode: '01/02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 628,
        minRank: 6399,
        includedMajors: '常规物化工科组（01 组 628 分 / 02 组 629 分）',
        tag: '普通',
      },
      {
        groupCode: '11组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 602,
        minRank: 11426,
        includedMajors: '南安普顿海洋工程联合学院（中外合作办学）',
        tag: '中外合办',
      },
      {
        groupCode: '12组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 579,
        minRank: 16724,
        includedMajors: '中外合作办学（常规工科合作项目）',
        tag: '中外合办',
      },
    ],
  },

  // 45. 华东理工大学
  ecust: {
    universityId: 'ecust',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '上海核心 211：02 物化组 620 分（7804 名），01 不限组 619 分（7983 名），化工/医药/计算机在上海外企与大厂就业极稳。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 620,
        minRank: 7804,
        includedMajors: '化学工程与工艺（A+）、生物医药、计算机、人工智能、自动化、材料等主力理工',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 619,
        minRank: 7983,
        includedMajors: '经济学、金融学、工商管理、法学等商科人文组',
        tag: '普通',
      },
    ],
  },

  // 46. 河海大学
  hhu: {
    universityId: 'hhu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '水利全国第一 + 电气/计算机强 211：01 物化组 614 分（8923 名），02 不限组 599 分，04 中外合办 580 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 614,
        minRank: 8923,
        includedMajors: '水利水电工程（A+）、电气工程、计算机、人工智能、港口航道与海洋工程等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 599,
        minRank: 12103,
        includedMajors: '法学、经济学、会计学、工商管理、播音/新闻等',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 592,
        minRank: 13650,
        includedMajors: '思想政治教育等限政治专业',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 580,
        minRank: 16470,
        includedMajors: '河海里尔学院（中外合作办学：土木/机械/环境工程）',
        tag: '中外合办',
      },
    ],
  },

  // 47. 西南交通大学
  swjtu: {
    universityId: 'swjtu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '轨道交通与电气强 211：01 主力物化组 618 分（8158 名），利兹学院等中外合办 577–585 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 618,
        minRank: 8158,
        includedMajors: '交通运输（A+）、电气工程、计算机、人工智能、车辆工程、土木与茅以升学院等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        minRank: 15321,
        includedMajors: '西南交大-利兹学院（中外合作办学：计算机/电子电气工程等）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 577,
        minRank: 17264,
        includedMajors: '中外合作办学（土木/机械工程合作方向）',
        tag: '中外合办',
      },
    ],
  },

  // 48. 合肥工业大学
  hfut: {
    universityId: 'hfut',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '汽车/计算机/电气/微电子老牌工科 211：02 物化组 604 分（10979 名），01 物理组 589 分，03 中外合办 590 分，600 分段极高性价比。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        minRank: 10979,
        includedMajors: '车辆工程、计算机、人工智能、微电子、电气、机械、仪器科学等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 590,
        minRank: 14120,
        includedMajors: '中外合作办学（国际经济与贸易等方向）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 589,
        minRank: 14358,
        includedMajors: '管理科学与工程（A类王牌）、信息管理、大数据管理（限物理）',
        tag: '普通',
      },
    ],
  },

  // 49. 苏州大学
  suda: {
    universityId: 'suda',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '长三角高颜值综合 211：普通批 625–630 分（6087–6896 名），中外合办 05 组 603 分（11195 名）。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '政+史+地',
        minScore: 630,
        minRank: 6087,
        includedMajors: '历史学、政治学与人文特色方向',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 629,
        minRank: 6251,
        includedMajors: '法学（王健法学院王牌）、金融学、会计学、汉语言文学、新闻传播等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 627,
        minRank: 6561,
        includedMajors: '临床医学（5+3一体化/五年制）、放射医学、计算机、人工智能等热门理工医',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 625,
        minRank: 6896,
        includedMajors: '电子信息、材料、光电、化学、药学等常规理工组',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 603,
        minRank: 11195,
        includedMajors: '中外合作办学（计算机/金融数学合作方向）',
        tag: '中外合办',
      },
    ],
  },

  // 50. 东华大学
  dhu: {
    universityId: 'dhu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '上海核心 211：01 不限组 614 分（8923 名），02 物化组 605 分（10753 名），605 分即可去上海读 211 工科。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 614,
        minRank: 8923,
        includedMajors: '金融学、会计学、法学、时尚传播、工业设计等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 605,
        minRank: 10753,
        includedMajors: '纺织工程（A+）、材料科学、计算机、人工智能、电子信息、机械等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 51. 江南大学
  jiangnan: {
    universityId: 'jiangnan',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '食品科学与设计学全国顶尖 211：在京分 8 个组，591–602 分（中外合办 08 组 589 分），590–600 分段去长三角 211 优选。',
    groups: [
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 602,
        minRank: 11426,
        includedMajors: '计算机科学与技术、人工智能、物联网工程等热门信息工科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 600,
        minRank: 11883,
        includedMajors: '食品科学与工程（A+全球顶尖）、生物工程、发酵工程等绝对王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 599,
        minRank: 12103,
        includedMajors: '金融学、会计学、法学、汉语言文学等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '05/04/06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 591,
        minRank: 13897,
        includedMajors: '机械、化工、材料、纺织与环境等常规工科组（05 组 598 / 04 组 595 / 06 组 591）',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 596,
        minRank: 12777,
        includedMajors: '思想政治教育等限政治方向',
        tag: '普通',
      },
      {
        groupCode: '08组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 589,
        minRank: 14358,
        includedMajors: '中外合作办学（食品/生物技术等合作项目）',
        tag: '中外合办',
      },
    ],
  },

  // 52. 大连海事大学
  dlmu: {
    universityId: 'dlmu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '交通运输部直属 211：中外合办海商法/合作 04 组 610 分，普通批 583–598 分，航海类提前批 573 分。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 610,
        minRank: 9714,
        includedMajors: '中外合作办学（休斯顿国际学院/法学与商科合作方向）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 598,
        minRank: 12318,
        includedMajors: '法学（海商法全国顶尖）、国际经济与贸易、物流管理等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 597,
        minRank: 12555,
        includedMajors: '计算机、人工智能、电子信息、通信工程、自动化等主流信息工科',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 588,
        minRank: 14588,
        includedMajors: '交通运输、物流工程、信息管理（限物理）',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 583,
        minRank: 15792,
        includedMajors: '船舶与海洋工程、轮机工程（陆上）、材料与环境工程等',
        tag: '普通',
      },
      {
        groupCode: '06组',
        batch: '本科提前批A段',
        subjectReq: '物+化',
        minScore: 573,
        minRank: 18218,
        includedMajors: '航海技术、轮机工程（海上专业，提前批，需体检视力达标）',
        tag: '提前批',
      },
    ],
  },

  // 53. 长安大学
  chd: {
    universityId: 'chd',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '公路交通与汽车工程强 211：03 物化组 592 分（13650 名），01/02 组 580–581 分，580+ 分段稳录 211 优选。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 592,
        minRank: 13650,
        includedMajors: '道路桥梁与渡河工程、车辆工程、计算机、自动化、土木与交通工程等王牌工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 581,
        minRank: 16250,
        includedMajors: '工程管理、物流工程、信息管理（限物理）',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 580,
        minRank: 16470,
        includedMajors: '法学、经济学、新闻传播、外语等不限选科组',
        tag: '普通',
      },
    ],
  },

  // 54. 上海大学
  shu: {
    universityId: 'shu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '上海市属 211：01 不限组 616 分，02 物化组 609 分（9914 名），03 中外合办（悉尼工商）602 分，地处上海就业资源丰厚。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 616,
        minRank: 8526,
        includedMajors: '经济管理类、法学、新闻传播、人文社科类（大类通识培养）',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 609,
        minRank: 9914,
        includedMajors: '钱伟长学院/计算机、人工智能、微电子、通信、机械自动化等工学大类',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限 / 物化',
        minScore: 602,
        minRank: 11426,
        includedMajors: '悉尼工商学院 / 中欧工程技术学院（中外合作办学）',
        tag: '中外合办',
      },
    ],
  },

  // 55. 福州大学
  fzu: {
    universityId: 'fzu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '福建理工强 211：在京普通批 01 组 599 分（12103 名），化学/电气/计算机/微电子学科实力扎实。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 599,
        minRank: 12103,
        includedMajors: '化学（A-）、电气工程、计算机、人工智能、微电子、土木工程等主力工科',
        tag: '王牌/实验班',
      },
    ],
  },

  // 56. 暨南大学
  jnu: {
    universityId: 'jnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '华侨最高学府 211（广州/深圳/珠海）：01 不限组 614 分，02 物理组 607 分，03 物化组 603 分（11195 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 614,
        minRank: 8923,
        includedMajors: '新闻传播学类（王牌）、金融学、会计学、法学、汉语言文学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 607,
        minRank: 10332,
        includedMajors: '金融工程、经济统计学、信息管理等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 603,
        minRank: 11195,
        includedMajors: '计算机、人工智能、药学、临床医学、电子信息、生物医药等',
        tag: '普通',
      },
    ],
  },

  // 57. 深圳大学
  szu: {
    universityId: 'szu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '深圳南山科技园核心高校：01 不限组 612 分（9327 名），02 物化组 611 分（9523 名），腾讯/华为等大厂实习就业极便利。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 612,
        minRank: 9327,
        includedMajors: '金融学、法学、经济学、新闻传播、建筑与设计等',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 611,
        minRank: 9523,
        includedMajors: '计算机科学与技术（腾班）、人工智能、电子信息、微电子、临床医学等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 58. 华东政法大学
  ecupl: {
    universityId: 'ecupl',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '华东“法学东方明珠”：普通批 01 组 634 分（5441 名）；提前批侦查/公安政法类女生 615 分、男生 606 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 634,
        minRank: 5441,
        includedMajors: '法学（涉外法治/金融法/知识产权等王牌方向）、政治学、经管等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组(女)',
        batch: '本科提前批A段',
        subjectReq: '政治',
        minScore: 615,
        minRank: 8721,
        includedMajors: '提前批公安政法类（侦查学/治安学/边防等，女生线）',
        tag: '提前批',
      },
      {
        groupCode: '02组(男)',
        batch: '本科提前批A段',
        subjectReq: '政治',
        minScore: 606,
        minRank: 10538,
        includedMajors: '提前批公安政法类（侦查学/治安学等，男生线）',
        tag: '提前批',
      },
    ],
  },

  // 59. 中南财经政法大学
  zuel: {
    universityId: 'zuel',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '财经+政法双强 211：01 主力普通组 623 分（7249 名），02 中外合办组 576 分（17506 名）捡漏空间大。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 623,
        minRank: 7249,
        includedMajors: '法学（五院四系）、会计学、财政学、金融学、经济学等绝对王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 576,
        minRank: 17506,
        includedMajors: '中韩新媒体学院 / 中外合作办学项目',
        tag: '中外合办',
      },
    ],
  },

  // 60. 东北财经大学
  dufe: {
    universityId: 'dufe',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '老牌财经强校（应用经济学/会计 A 类）：01 不限组 595 分（13015 名），02 物理组 583 分（15792 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 595,
        minRank: 13015,
        includedMajors: '会计学、财务管理、金融学、财政学、经济学等王牌财经专业',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 583,
        minRank: 15792,
        includedMajors: '金融工程、经济统计学、大数据管理与量化财经（限物理）',
        tag: '普通',
      },
    ],
  },

  // 61. 上海外国语大学
  sisu: {
    universityId: 'sisu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '“北外南上外”211：04 政治组 629 分（6251 名），01 不限组 626 分，02 物理组 624 分，03 化学组 619 分。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 629,
        minRank: 6251,
        includedMajors: '国际政治、外交学、国际组织与全球治理（限政治）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 626,
        minRank: 6740,
        includedMajors: '翻译、英语、法学、国际经济与贸易、新闻传播、小语种等主力组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 624,
        minRank: 7064,
        includedMajors: '金融学、数据科学与大数据技术、信息管理（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '化学',
        minScore: 619,
        minRank: 7983,
        includedMajors: '语言数据科学 / 跨学科特定组（限化学）',
        tag: '普通',
      },
    ],
  },

  // 62. 中国美术学院
  caa: {
    universityId: 'caa',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院本科普通批投档线',
    highlightNote:
      '以下为不走艺考校考的普通文化课本科批 01 组（艺术史论/工业设计/建筑类等文化课直录），最低 595 分（13015 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 595,
        minRank: 13015,
        includedMajors: '艺术史论、艺术管理、工业设计（普通文化课直录方向）',
        tag: '普通',
      },
    ],
  },

  // 63. 中国药科大学
  cpu: {
    universityId: 'cpu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '“药界清华”211：01 不限组 605 分（10753 名），02 主力药学物化组 601 分（11659 名），创新药研发与药企校招第一梯队。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 605,
        minRank: 10753,
        includedMajors: '国际医药商学院（经济学、工商管理、医药法学、英语等）',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 601,
        minRank: 11659,
        includedMajors: '药学（A+）、临床药学、药物制剂、生物制药、孟目的学院拔尖班等',
        tag: '医学',
      },
    ],
  },

  // 64. 南方医科大学
  smu: {
    universityId: 'smu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '原第一军医大学、华南最强独立医科：01 临床/口腔主力组 616 分（8526 名），02 预防/基础/药学组 606 分（10538 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 616,
        minRank: 8526,
        includedMajors: '临床医学（八年制/卓越创新班/五年制）、口腔医学、麻醉学等核心医学',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        minRank: 10538,
        includedMajors: '预防医学、药学、生物医学工程、医学检验技术等',
        tag: '医学',
      },
    ],
  },

  // 65. 温州医科大学
  wmu: {
    universityId: 'wmu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '眼视光医学全国第一：普通批 01 组与中外合办 02 组同为 600 分（11883 名，02 组外语单科须 ≥ 120 分）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 600,
        minRank: 11883,
        includedMajors: '眼视光医学（5+3一体化/五年制王牌）、临床医学、口腔医学、药学等',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 600,
        minRank: 11883,
        includedMajors: '阿尔伯塔学院中外合作办学（临床医学/口腔/精神医学，外语 ≥ 120 分）',
        tag: '中外合办',
      },
    ],
  },

  // 66. 中国医科大学
  cmu: {
    universityId: 'cmu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '老牌重点医科（红医摇篮）：01 顶尖临床/红医班 626 分（6740 名），02 常规临床 605 分，04 中外合办 548 分，03 组 541 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 626,
        minRank: 6740,
        includedMajors: '临床医学（红医班/5+3一体化）、口腔医学等高分医学组',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 605,
        minRank: 10753,
        includedMajors: '临床医学（五年制）、麻醉学、医学影像学、儿科学等',
        tag: '医学',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 548,
        minRank: 24611,
        includedMajors: '中英联合学院中外合作办学（药学/生物制药，外语 ≥ 105 分）',
        tag: '中外合办',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 541,
        minRank: 26477,
        includedMajors: '预防医学、护理学、法医学、医学技术类等',
        tag: '医学',
      },
    ],
  },

  // 67. 重庆医科大学
  cqmu: {
    universityId: 'cqmu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '西南临床/儿科强医科：01 临床主力组 584 分（15547 名），03 中外合办 566 分，02 组 546 分，580 分段学临床高性价比。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 584,
        minRank: 15547,
        includedMajors: '临床医学（5+3一体化/五年制）、儿科学（全国王牌）、口腔医学等',
        tag: '医学',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 566,
        minRank: 19960,
        includedMajors: '中外合作办学（临床/生物医学方向，外语 ≥ 120 分）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 546,
        minRank: 25150,
        includedMajors: '药学、预防医学、医学检验与影像技术、护理学等',
        tag: '医学',
      },
    ],
  },

  // 68. 华中师范大学
  ccnu: {
    universityId: 'ccnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '教育部直属六大师范之一：02 物理组 615 分（8721 名），01 不限组 612 分（9327 名），其余特定理工组可低至 599 分左右。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 615,
        minRank: 8721,
        includedMajors: '数学、物理学、信息管理、心理学等优势师范与理科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 612,
        minRank: 9327,
        includedMajors: '汉语言文学、教育学、历史学、法学、经济学、英语等主力不限组',
        tag: '普通',
      },
    ],
  },

  // 69. 东北师范大学
  nenu: {
    universityId: 'nenu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '教育部直属六大师范之一，在京中小学名校招聘认可度极高：普通批综合投档底线 596 分（12777 名）。',
    groups: [
      {
        groupCode: '普通批代表组',
        batch: '本科普通批',
        subjectReq: '不限 / 物+化',
        minScore: 596,
        minRank: 12777,
        includedMajors: '数学、物理、化学、汉语言文学、历史、英语、教育学与马克思主义理论等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 70. 陕西师范大学
  snnu: {
    universityId: 'snnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '教育部直属六大师范之一：02 史政组 621 分（7613 名），01 不限组 594 分（13220 名），03 物理组 577 分（17264 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政/史',
        minScore: 621,
        minRank: 7613,
        includedMajors: '历史学、思想政治教育等王牌人文师范方向',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 594,
        minRank: 13220,
        includedMajors: '汉语言文学、教育学、心理学、英语、经济学等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 577,
        minRank: 17264,
        includedMajors: '数学、物理学、计算机、地理科学等理科方向',
        tag: '普通',
      },
    ],
  },

  // 71. 西南大学
  swu: {
    universityId: 'swu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '教育部直属综合+师范 211：03 历史组 615 分，01 不限组 606 分，02 不限组 591 分，04 物化组 588 分（14588 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 615,
        minRank: 8721,
        includedMajors: '历史学、汉语言文学等相关限历史方向',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 606,
        minRank: 10538,
        includedMajors: '心理学（A-王牌）、教育学、法学、经济学、新闻等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 591,
        minRank: 13897,
        includedMajors: '外语、公共管理等常规不限组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 588,
        minRank: 14588,
        includedMajors: '计算机、人工智能、农学/蚕学、食品、生物科学、药学等',
        tag: '普通',
      },
    ],
  },

  // 72. 南京师范大学
  njnu: {
    universityId: 'njnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '华东强实力 211 师范：02 地理组（A类王牌）高达 630 分（6087 名），01 不限组 614 分，03 物化组 597 分（12555 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '地理',
        minScore: 630,
        minRank: 6087,
        includedMajors: '地理科学、地理信息科学（全国顶尖 A 类王牌，限地理）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 614,
        minRank: 8923,
        includedMajors: '汉语言文学、法学、教育学、心理学、新闻传播、英语、金融等',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 597,
        minRank: 12555,
        includedMajors: '计算机科学与技术、电气、自动化、数学、生物工程等',
        tag: '普通',
      },
    ],
  },

  // 73. 华南师范大学
  scnu: {
    universityId: 'scnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '粤港澳大湾区头号师范 211（心理学 A+）：01 不限组 592 分（13650 名），珠三角教育系统校招认可度极高。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 592,
        minRank: 13650,
        includedMajors: '心理学（A+王牌）、教育学、汉语言文学、法学、经济学、外语等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 74. 南京农业大学
  njau: {
    universityId: 'njau',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '农经/食品/生命科学顶尖 211：01 不限组 601 分（11659 名），02 物化组 580 分（16470 名），580 分稳进南京 211。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 601,
        minRank: 11659,
        includedMajors: '农林经济管理（A+）、金融学、会计学、土地资源管理、法学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 580,
        minRank: 16470,
        includedMajors: '生物科学、动物医学、食品科学、计算机、人工智能、植物保护等',
        tag: '普通',
      },
    ],
  },

  // 75. 华中农业大学
  hzau: {
    universityId: 'hzau',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '生命科学/生物信息/动医 3 个 A+ 学科 211：01 不限组 593 分，02/03 物理与物化组 585 分，04 物+生组 577 分（17264 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 593,
        minRank: 13430,
        includedMajors: '经济学类、工商管理类、法学、广告学等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '02/03组',
        batch: '本科普通批',
        subjectReq: '物理 / 物+化',
        minScore: 585,
        minRank: 15321,
        includedMajors: '生物信息学、计算机、人工智能、食品科学、动物医学、智慧农业等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+生',
        minScore: 577,
        minRank: 17264,
        includedMajors: '生物科学、园艺（A+）、水产养殖等生命科学特色组',
        tag: '普通',
      },
    ],
  },

  // 76. 南京信息工程大学
  nuist: {
    universityId: 'nuist',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '大气科学全国第一（双一流）+ 计算机强势：01 物化组 618 分（8158 名），02 中外合办（雷丁学院）606 分（10538 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 618,
        minRank: 8158,
        includedMajors: '大气科学（A+全国第一，气象局直通）、计算机、人工智能、电子信息等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        minRank: 10538,
        includedMajors: '雷丁学院中外合作办学（大气/数据科学/应用化学等中英双学位）',
        tag: '中外合办',
      },
    ],
  },

  // 77. 郑州大学
  zzu: {
    universityId: 'zzu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '中原唯一“双一流+211”综合大校：03 物化组 603 分（11195 名），02 物化组 600 分，01 不限组 599 分（12103 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 603,
        minRank: 11195,
        includedMajors: '临床医学（5+3一体化/五年制）、计算机、人工智能、化学、材料等优势组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 600,
        minRank: 11883,
        includedMajors: '水利、化工、机械、电子信息等常规理工组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 599,
        minRank: 12103,
        includedMajors: '法学、经济学、新闻传播、考古学、历史学等不限选科组',
        tag: '普通',
      },
    ],
  },

  // 78. 香港中文大学(深圳)
  cuhksz: {
    universityId: 'cuhksz',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京本科提前批 A 段投档线',
    highlightNote:
      '全英文书院制顶校（发港中大正式学位证），在京放本科提前批 A 段：06 不限组 644 分（3976 名），07 物化组 642 分（4245 名），不占普通批志愿。',
    groups: [
      {
        groupCode: '06组',
        batch: '本科提前批A段',
        subjectReq: '不限',
        minScore: 644,
        minRank: 3976,
        includedMajors: '经管学院（金融/经济/会计）、人文社科学院试验班（全英文授课）',
        tag: '提前批',
      },
      {
        groupCode: '07组',
        batch: '本科提前批A段',
        subjectReq: '物+化',
        minScore: 642,
        minRank: 4245,
        includedMajors: '数据科学/理工/人工智能/金融工程/临床医学等理工医试验班（全英文）',
        tag: '提前批',
      },
    ],
  },

  // 79. 西湖大学
  westlake: {
    universityId: 'westlake',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 西湖大学本科招生简章公告',
    highlightNote:
      '2025 年西湖大学普通高考本科仅面向浙江（创新班/三位一体）及河南、重庆等少数试点省市招生，尚未在北京市投放普通批统招计划；后续是否拓展至北京请关注西湖大学本科招生网当年最新简章。',
    groups: [],
  },
};
