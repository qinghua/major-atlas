import type { UniversityYearCutoffRecord } from './beijing2025Cutoffs';

/**
 * 2026 年京外 33 所高校在京官方投档线（Part 1：tongji .. hhu）
 * 数据口径：2026 年北京教育考试院（bjeea.cn）正式公布的《2026年北京市高招本科普通批录取投档线》
 */
export const BEIJING_2026_CUTOFFS_EXTRA_1: Record<
  string,
  UniversityYearCutoffRecord
> = {
  // 1. 同济大学
  tongji: {
    universityId: 'tongji',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 同济 02 物化主力组 661 分（基本与 2025 的 662 持平，位次更前），01 不限组与 03 中外合办组同为 650 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 661,
        includedMajors: '工科试验班（国豪精英班/AI/信息/车辆/建筑土木/理科试验班等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 650,
        includedMajors: '经济管理试验班、法学、人文科学试验班（不限选科）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 650,
        includedMajors: '中德工程学院等中外合作办学工科项目',
        tag: '中外合办',
      },
    ],
  },

  // 2. 武汉大学
  whu: {
    universityId: 'whu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 武大 03 物化组 651 分，01 不限与 02 物化同为 649 分；04 中外合办大幅回升至 643 分（较 2025 的 618 涨 25 分）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        includedMajors: '雷军班/计算机、人工智能、网安、遥感测绘、临床医学等核心理工医',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 649,
        includedMajors: '工科试验班（水利/电气/动力/测绘/电子信息常规理工组）',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 649,
        includedMajors: '法学、经济学类、工商管理、新闻传播、人文科学试验班等',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 643,
        includedMajors: '中外合作办学项目（2026 热度明显回升）',
        tag: '中外合办',
      },
    ],
  },

  // 3. 东南大学
  seu: {
    universityId: 'seu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 东南大学 01 主力物化组 654 分，新增 02 中外合办组（机器人/智能制造方向）627 分，成 985 工科高性价比通道。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 654,
        includedMajors: '工科试验班（吴健雄学院/电子信息/计算机AI/自动化/建筑土木/未来技术等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 627,
        includedMajors: '中外合作办学（2026 新增机器人工程、智能制造工程等合作项目）',
        tag: '中外合办',
      },
    ],
  },

  // 4. 西北工业大学
  nwpu: {
    universityId: 'nwpu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 西工大在京普通批中外合办及部分专业组投档线落在 634–638 分区间（本部核心航空航天/信息工科参考 650+ 梯队）。',
    groups: [
      {
        groupCode: '中外合办/特色组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 634,
        maxScore: 638,
        includedMajors: '伦敦玛丽女王大学工程学院等中外合作办学与特色物化组（634–638 分）',
        tag: '中外合办',
      },
    ],
  },

  // 5. 国防科技大学
  nudt: {
    universityId: 'nudt',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 无军籍地方本科生 01 物化组 648 分（与 2025 的 649 分几乎持平）。',
    groups: [
      {
        groupCode: '01组(无军籍)',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 648,
        includedMajors: '计算机、人工智能、电子信息、自动化、航空航天等无军籍地方本科专业',
        tag: '王牌/实验班',
      },
    ],
  },

  // 6. 四川大学
  scu: {
    universityId: 'scu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 四川大学 06 主力物化/华西医学组高达 658 分（较 2025 再攀升）。',
    groups: [
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 658,
        includedMajors: '华西口腔医学/华西临床医学、计算机与人工智能等全校核心高分物化组',
        tag: '王牌/实验班',
      },
    ],
  },

  // 7. 华南理工大学
  scut: {
    universityId: 'scut',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 华工全线稳涨：03 物化组 642 分、04 物化组 639 分、01 不限组 634 分、02 政治组 630 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 642,
        includedMajors: '广州国际校区工科试验班（AI/微电子/机器人/智能制造/数据科学等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 639,
        includedMajors: '计算机类、电子信息类、电气、自动化、建筑学、材料化工等主力工科',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 634,
        includedMajors: '经济学类、工商管理类、法学、新闻传播等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 630,
        includedMajors: '行政管理/马克思主义理论等限政治方向',
        tag: '普通',
      },
    ],
  },

  // 8. 大连理工大学
  dlut: {
    universityId: 'dlut',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 主校区物化主力组升至 653 分，中外合办及盘锦校区组落在 619–622 分。',
    groups: [
      {
        groupCode: '主校区主力物化组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 653,
        includedMajors: '电子信息类、计算机、人工智能、未来技术/拔尖创新班、机械化工等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '合办/盘锦组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 619,
        maxScore: 622,
        includedMajors: '中外合作办学及盘锦校区理工专业组（619–622 分）',
        tag: '中外合办',
      },
    ],
  },

  // 9. 山东大学
  sdu: {
    universityId: 'sdu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 山东大学核心理工/医药交叉专业组投档线约 640 分。',
    groups: [
      {
        groupCode: '主力物化组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 640,
        includedMajors: '数学类、计算机、人工智能、电子信息、电气、临床医学（齐鲁医学）等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 10. 中南大学
  csu: {
    universityId: 'csu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 中南大学 5 组全量公开：01 物化主力组 642 分，03/02 物化生医学组 628–633 分，05/04 中外合办 624–626 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 642,
        includedMajors: '计算机、人工智能、自动化、交通运输、新能源与冶金材料等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化+生',
        minScore: 633,
        includedMajors: '湘雅医学院临床医学/口腔医学等高分医学专业组',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化+生',
        minScore: 628,
        includedMajors: '基础医学、药学、预防医学等湘雅医学大类组',
        tag: '医学',
      },
      {
        groupCode: '05/04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 624,
        maxScore: 626,
        includedMajors: '邓迪国际学院中外合作办学（05 组 626 分 / 04 组 624 分）',
        tag: '中外合办',
      },
    ],
  },

  // 11. 华东师范大学
  ecnu: {
    universityId: 'ecnu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 华师大极度稳定：01 不限组与 03 物化组继续保持 645 分（与 2025 分毫不差），02 政治组 640 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 645,
        includedMajors: '软件工程、计算机、人工智能、数据科学、统计学、数学、心理学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 645,
        includedMajors: '汉语言文学、经济学类、金融学、法学、教育学、新闻传播等',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 640,
        includedMajors: '政治学、思想政治教育、国际政治等限政治方向',
        tag: '普通',
      },
    ],
  },

  // 12. 重庆大学
  cqu: {
    universityId: 'cqu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 重庆大学 4 组全量公开且全线上涨：01 组 643 分、02 组 641 分、03 组 635 分，04 中外合办 628 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 643,
        includedMajors: '电气工程、计算机、人工智能、弘深书院拔尖班等最高分主力组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 641,
        includedMajors: '电子信息、软件工程、自动化与核心信息工科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 635,
        includedMajors: '建筑、土木、机械、能源与材料常规工科组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 628,
        includedMajors: '辛辛那提大学联合学院（中外合作办学：电气/机械带薪实习项目）',
        tag: '中外合办',
      },
    ],
  },

  // 13. 吉林大学
  jlu: {
    universityId: 'jlu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 吉林大学高分不限组（法学/经管）641 分，物理工科组 622 分，中外合办及部分特殊组 605–622 分。',
    groups: [
      {
        groupCode: '高分不限组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 641,
        includedMajors: '法学（五院四系王牌）、经济学类等高分不限组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '主力物理/工科组',
        batch: '本科普通批',
        subjectReq: '物理 / 物+化',
        minScore: 622,
        includedMajors: '计算机、车辆、电子信息、机械、化学与常规理工组',
        tag: '普通',
      },
      {
        groupCode: '中外合办/特殊组',
        batch: '本科普通批',
        subjectReq: '不限 / 物+化',
        minScore: 605,
        maxScore: 622,
        includedMajors: '中外合作办学及部分特定专业组（605–622 分）',
        tag: '中外合办',
      },
    ],
  },

  // 14. 湖南大学
  hnu: {
    universityId: 'hnu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 湖南大学物化主力组升至 635 分，历史/人文组约 620 分，整体落在 620–635 分区间。',
    groups: [
      {
        groupCode: '主力物化组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 635,
        includedMajors: '计算机、人工智能、电气、车辆/机械、土木建筑、化学等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '人文/历史组',
        batch: '本科普通批',
        subjectReq: '历史 / 不限',
        minScore: 620,
        includedMajors: '法学、金融、会计、新闻传播、岳麓书院人文类',
        tag: '普通',
      },
    ],
  },

  // 15. 兰州大学
  lzu: {
    universityId: 'lzu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 兰州大学 5 组全量公开：04 顶尖物化组 629 分、05 物化组 625 分、02 历史组 619 分、03 历史组 610 分、07 物化组 603 分。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 629,
        includedMajors: '萃英班、计算机、人工智能、临床医学、核工程等高分物化组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 625,
        includedMajors: '化学（A类王牌）、物理学、数学、大气科学等基础理科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 619,
        includedMajors: '历史学、汉语言文学、敦煌学等王牌人文组',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 610,
        includedMajors: '民族学、考古与常规历史限选组',
        tag: '普通',
      },
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 603,
        includedMajors: '草学（A+）、生态学、农林与常规物化组（603 分进 985）',
        tag: '普通',
      },
    ],
  },

  // 16. 西安电子科技大学
  xidian: {
    universityId: 'xidian',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 西电在京大涨：03 主力电子/计算机/芯片物化组冲至 648 分（较 2025 涨 8 分！），06 中外合办 628 分，01 物理组 623 分，02 历史组 593 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 648,
        includedMajors: '电子信息类、计算机类、人工智能、集成电路、网络安全、通信工程等王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 628,
        includedMajors: '中外合作办学（通信工程/电子信息工程中英合作项目）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 623,
        includedMajors: '信息管理、大数据管理与经济管理（限物理）',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 593,
        includedMajors: '人文与社科方向（限历史）',
        tag: '普通',
      },
    ],
  },

  // 17. 上海财经大学
  shufe: {
    universityId: 'shufe',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 上财 04 物化组 634–635 分、02 物理组 634 分、01 不限组 630 分（较 2025 进一步亲民，630–635 分读顶财性价比高）。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 634,
        maxScore: 635,
        includedMajors: '数字经济/计算机与金融科技、数据科学、数学类（限物化）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 634,
        includedMajors: '金融工程、量化金融、统计学类（限物理）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 630,
        includedMajors: '会计学、金融学、经济学、法学、财政学等主力财经专业',
        tag: '普通',
      },
    ],
  },

  // 18. 西南财经大学
  swufe: {
    universityId: 'swufe',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 西南财大常规主力组约 618 分，中外合办/特定专业组最低触及 583 分。',
    groups: [
      {
        groupCode: '常规主力组',
        batch: '本科普通批',
        subjectReq: '不限 / 物理',
        minScore: 618,
        includedMajors: '金融学、会计学、经济学、金融工程与法学等主力财经组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '中外合办/特定组',
        batch: '本科普通批',
        subjectReq: '不限 / 物理',
        minScore: 583,
        includedMajors: '特拉华数据科学学院等中外合作办学及特定组',
        tag: '中外合办',
      },
    ],
  },

  // 19. 西南政法大学
  swupl: {
    universityId: 'swupl',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 西政 03 中外合办组 622 分，02 不限主力组 616 分，五院四系高性价比法学名校。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 622,
        includedMajors: '中外合作办学（法学中英合作项目）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 616,
        includedMajors: '法学（主力王牌）、知识产权、新闻传播、经管等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 20. 南京医科大学
  njmu: {
    universityId: 'njmu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 南医大核心医学组大幅上涨：02/03 物化组双双达到 609 分（较 2025 涨 24 分），04 组 574 分。',
    groups: [
      {
        groupCode: '02组 / 03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 609,
        includedMajors: '临床医学（5+3一体化/五年制）、口腔医学、儿科学等核心临床组',
        tag: '医学',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 574,
        includedMajors: '预防医学（A+）、药学、生物医学工程、医学技术类等',
        tag: '医学',
      },
    ],
  },

  // 21. 南京航空航天大学
  nuaa: {
    universityId: 'nuaa',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 南航 7 组全量公开：02/03 顶尖物化组 646 分、04 物化组 635 分、05–07 中外合办 616–626 分、01 历史组 600 分。',
    groups: [
      {
        groupCode: '02组 / 03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 646,
        includedMajors: '长空创新班、飞行器设计、计算机、人工智能、集成电路等顶尖工科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 635,
        includedMajors: '电子信息类、自动化、能源动力、机械、交通运输、民航等主力工科',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 626,
        includedMajors: '中外合作办学高分合作工科组',
        tag: '中外合办',
      },
      {
        groupCode: '06组 / 07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 616,
        includedMajors: '中外合作办学常规工科合作项目（06/07 组同为 616 分）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 600,
        includedMajors: '法学、人文社科类（限历史）',
        tag: '普通',
      },
    ],
  },

  // 22. 南京理工大学
  njust: {
    universityId: 'njust',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 南理工物化主力大涨：03 组冲至 639 分（较 2025 涨 9 分），04 组 632 分，02 历史组 603 分，01 物理组 577 分捡漏。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 639,
        includedMajors: '计算机、人工智能、电子信息、自动化、光电与鼎新拔尖班等主力高分组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 632,
        includedMajors: '兵器/机械、化工材料、能源动力等优势工科组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 603,
        includedMajors: '法学、公共管理等人文社科（限历史）',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 577,
        includedMajors: '经管与工业工程类（限物理，2026 出现亲民低点）',
        tag: '普通',
      },
    ],
  },

  // 23. 武汉理工大学
  whut: {
    universityId: 'whut',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 武理工极度稳定：04 中外合办物化组 607 分、02 主力物化组 606 分、03 中外合办不限组 593 分。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 607,
        includedMajors: '中外合作办学（车辆工程/计算机等物化方向）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        includedMajors: '车辆工程、计算机、自动化、材料科学、船舶海洋、交通物流等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 593,
        includedMajors: '中外合作办学（金融学等不限选科方向）',
        tag: '中外合办',
      },
    ],
  },

  // 24. 南京邮电大学
  njupt: {
    universityId: 'njupt',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 南邮 01 物化组 609 分（与 2025 的 610 分高度一致），610 分段读通信/芯片双一流的标杆校。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 609,
        includedMajors: '通信工程、电子信息、计算机、人工智能、集成电路、信息安全等主力',
        tag: '王牌/实验班',
      },
    ],
  },

  // 25. 杭州电子科技大学
  hdu: {
    universityId: 'hdu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 杭电 03 主力计算机/电类物化组 604 分，04 中外合办物化组 596 分，02 物理组 583 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        includedMajors: '计算机科学与技术、电子信息工程、集成电路、通信、自动化等王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 596,
        includedMajors: '圣光机联合学院等中外合作办学（计算机/自动化）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 583,
        includedMajors: '会计/信息管理与数字经济等（限物理）',
        tag: '普通',
      },
    ],
  },

  // 26. 上海科技大学
  shanghaitech: {
    universityId: 'shanghaitech',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 上海科技大学在京综合评价招生简章',
    highlightNote:
      '2026 上科大在京继续采取「本科提前批·校园开放日综合评价」（须选物理+化学，春季报名初审 + 6月校园开放日获加分档位 + 高考成绩择优录取），不参加普通批平行志愿统招。',
    groups: [],
  },

  // 27. 南方科技大学
  sustech: {
    universityId: 'sustech',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 南方科技大学在京综合评价招生简章',
    highlightNote:
      '2026 南科大在京继续采用本科提前批「631 综合评价」（高考 60% + 校测 30% + 高中平时 10%，须选物理+化学并于春季提前报名校测），不参加普通批平行志愿统招。',
    groups: [],
  },

  // 28. 东北大学
  neu: {
    universityId: 'neu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 东北大学秦皇岛分校 4 组全量公开：03 物化组 622 分、02 物理组 617 分、04 中外合办 616 分、01 不限组 606 分（拿同款东北大学 985 毕业证）。',
    groups: [
      {
        groupCode: '秦皇岛03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 622,
        includedMajors: '计算机、人工智能、自动化、电子信息、通信工程等（与沈阳本部同发东北大学 985 证）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '秦皇岛02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 617,
        includedMajors: '大数据管理、工业工程、信息管理等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '秦皇岛04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 616,
        includedMajors: '悉尼智能科技学院中外合作办学（计算机/通信/应用统计）',
        tag: '中外合办',
      },
      {
        groupCode: '秦皇岛01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 606,
        includedMajors: '经济学类、行政管理、会计学、英语等（606 分拿 985 学历）',
        tag: '普通',
      },
    ],
  },

  // 29. 中国海洋大学
  ouc: {
    universityId: 'ouc',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 中国海洋大学 3 个物化组高度稳定：03 组 623 分、02 组 621 分、04 组 620 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 623,
        includedMajors: '计算机、人工智能、电子信息、海洋科学（A+）等高分理工组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 621,
        includedMajors: '水产/生物、大气科学、药学、食品与海洋工程组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 620,
        includedMajors: '环境、地学、数学与化学类常规物化组',
        tag: '普通',
      },
    ],
  },

  // 30. 西北农林科技大学
  nwafu: {
    universityId: 'nwafu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 西农全线抬升：03 物化生组 619 分、02 物化组 612 分（较 2025 涨 8 分）、04 中外合办不限组 595 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化+生',
        minScore: 619,
        includedMajors: '生物科学、动物医学、生命科学拔尖创新班等（限物化生）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 612,
        includedMajors: '计算机、人工智能、水利水电、食品、葡萄酒工程、智慧农业等',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 595,
        includedMajors: '中外合作办学（595 分读 985 院校）',
        tag: '中外合办',
      },
    ],
  },

  // 31. 哈尔滨工程大学
  hrbeu: {
    universityId: 'hrbeu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 哈工程 03 主力物化组 639 分、04 物化组 631 分，其余校区/合办组 579–635 分，02 政史组 578 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 639,
        includedMajors: '未来技术/陈赓班、计算机、人工智能、电子信息、水声工程等王牌组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 631,
        includedMajors: '核工程、船舶海洋、自动化、智能制造与能源动力等主力工科',
        tag: '普通',
      },
      {
        groupCode: '中外合办/其余组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 579,
        maxScore: 635,
        includedMajors: '南安普顿海洋工程联合学院等中外合办及细分物化组（579–635 分）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政+史',
        minScore: 578,
        includedMajors: '法学、人文社科方向（限政史）',
        tag: '普通',
      },
    ],
  },

  // 32. 华东理工大学
  ecust: {
    universityId: 'ecust',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 华理 01 不限组 616 分、02 物化组 615 分，615 分读上海老牌 211 理工强校非常稳健。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 616,
        includedMajors: '经济学、金融学、工商管理、法学等商科人文组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 615,
        includedMajors: '化学工程与工艺（A+）、生物医药、计算机、人工智能、自动化、材料等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 33. 河海大学
  hhu: {
    universityId: 'hhu',
    provinceCode: 'beijing',
    year: 2026,
    granularity: '院校专业组',
    sourceLabel: '2026 北京教育考试院（bjeea.cn）官方投档线',
    highlightNote:
      '2026 河海大学 4 组全量公开：01 不限组 608 分、03 物化组 598 分、02 物理组 589 分、04 中外合办 580 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 608,
        includedMajors: '法学、经济学、会计学、工商管理、播音/新闻等',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 598,
        includedMajors: '水利水电工程（A+）、电气工程、计算机、人工智能、港口航道与海洋工程等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 589,
        includedMajors: '工程管理、信息管理与大数据管理（限物理）',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 580,
        includedMajors: '河海里尔学院（中外合作办学：土木/机械/环境工程）',
        tag: '中外合办',
      },
    ],
  },
};
