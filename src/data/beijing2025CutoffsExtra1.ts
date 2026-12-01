import type { UniversityYearCutoffRecord } from './beijing2025Cutoffs';

/**
 * 2025 年京外 40 所顶尖 985 / 行业王牌高校在京真实投档线（Part 1：fudan .. nwafu）
 * 数据口径：2025 年北京教育考试院本科普通批/提前批投档线及各高校官方招录公开数据
 */
export const BEIJING_2025_CUTOFFS_EXTRA_1: Record<
  string,
  UniversityYearCutoffRecord
> = {
  // 1. 复旦大学
  fudan: {
    universityId: 'fudan',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '02 物化组 680 分（685 名）、01 不限组 679 分（742 名），稳居华五在京最头部梯队。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 680,
        minRank: 685,
        includedMajors: '工科试验班（AI/微电子/计算机）、数学类、自然科学试验班、临床医学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 679,
        minRank: 742,
        includedMajors: '经济学类、法学、新闻传播学类、人文科学试验班、管理类等',
        tag: '普通',
      },
    ],
  },

  // 2. 上海交通大学
  sjtu: {
    universityId: 'sjtu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '03 组（顶尖工科/AI/电院）685 分（461 名，与清华 02 组齐平），02 组 681 分，01 不限组 672 分，04 中外合办 668 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 685,
        minRank: 461,
        includedMajors: '电子信息类（IEEE试点班）、人工智能、计算机、工科试验班顶尖方向',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 681,
        minRank: 639,
        includedMajors: '工科试验班类、理科试验班类、临床医学等主力理工医大类',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 672,
        minRank: 1157,
        includedMajors: '经济学类（安泰经管）、法学、人文社科试验班等',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 668,
        minRank: 1474,
        includedMajors: '密西根学院 / 巴黎卓越工程师学院等中外合作办学工科项目',
        tag: '中外合办',
      },
    ],
  },

  // 3. 浙江大学
  zju: {
    universityId: 'zju',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '02 物化组 677 分（861 名），01 不限组 673 分（1088 名），医药/特定组约 661 分（2059 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 677,
        minRank: 861,
        includedMajors: '工科试验班（信息/竺可桢/计算机/AI）、理科试验班、医学试验班等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 673,
        minRank: 1088,
        includedMajors: '社会科学试验班（经管/法学）、人文科学试验班等',
        tag: '普通',
      },
      {
        groupCode: '医药/专项组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 661,
        minRank: 2059,
        includedMajors: '药学、应用生物科学、农学与生命科学相关方向',
        tag: '医学',
      },
    ],
  },

  // 4. 中国科学技术大学
  ustc: {
    universityId: 'ustc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '全校理工试验班统一打包在 01 物化组（674 分 / 1029 名），入校后转专业极度自由（几乎零门槛）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 674,
        minRank: 1029,
        includedMajors: '理科试验班类、工科试验班（计算机/AI/量子信息/数学/物理/少年班学院等）',
        tag: '王牌/实验班',
      },
    ],
  },

  // 5. 南京大学
  nju: {
    universityId: 'nju',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '02 物化组 672 分（1157 名）、01 不限组 670 分（1328 名），03 中外合办组 652 分（2999 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 672,
        minRank: 1157,
        includedMajors: '计算机科学与技术、人工智能、软件工程、理科试验班（匡亚明/数理/天文/地学）等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 670,
        minRank: 1328,
        includedMajors: '社会科学试验班（法学/经管）、人文科学试验班（文史哲）等',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化 / 不限',
        minScore: 652,
        minRank: 2999,
        includedMajors: '中外合作办学项目（南大苏州校区/国际合作方向）',
        tag: '中外合办',
      },
    ],
  },

  // 6. 哈尔滨工业大学
  hit: {
    universityId: 'hit',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '哈工大在京强势领跑工科 985：02 物化组高达 676 分（911 名，紧追浙大），01 不限组 665 分（1732 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 676,
        minRank: 911,
        includedMajors: '工科试验班（英才本硕博连读：AI/计算机/航天/机器人/未来技术学院等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 665,
        minRank: 1732,
        includedMajors: '经济管理试验班、建筑与人文社科类（不限选科）',
        tag: '普通',
      },
    ],
  },

  // 7. 西安交通大学
  xjtu: {
    universityId: 'xjtu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '在京分组清晰：04 主力物化工科组 655 分（2652 名），02 物理经管组 652 分，06 中外合办电气 646 分、05 工业设计合办 630 分。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 655,
        minRank: 2652,
        includedMajors: '工科试验班（计算机、人工智能、电气、微电子、钱学森/越杰班等核心工科）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 652,
        minRank: 2999,
        includedMajors: '经济学类、管理科学与工程类、金融数学等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 647,
        minRank: 3590,
        includedMajors: '公共管理类、法学、文科试验班（不限选科）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 646,
        minRank: 3712,
        includedMajors: '文科试验班类、新闻传播学类（限历史）',
        tag: '普通',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 646,
        minRank: 3712,
        includedMajors: '中外合作办学（电气工程及其自动化等米兰理工联合项目）',
        tag: '中外合办',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物理/不限',
        minScore: 630,
        minRank: 6087,
        includedMajors: '中外合作办学（工业设计等联合设计项目）',
        tag: '中外合办',
      },
    ],
  },

  // 8. 同济大学
  tongji: {
    universityId: 'tongji',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '02 物化组 662 分（1961 名），01 不限组 658 分（2331 名），03 中外合办 656 分（2540 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 662,
        minRank: 1961,
        includedMajors: '工科试验班（国豪精英班/信息/人工智能/车辆/建筑土木/理科试验班等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 658,
        minRank: 2331,
        includedMajors: '经济管理试验班、法学、人文科学试验班（不限选科）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 656,
        minRank: 2540,
        includedMajors: '中德工程学院等中外合作办学工科项目',
        tag: '中外合办',
      },
    ],
  },

  // 9. 南开大学
  nankai: {
    universityId: 'nankai',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '京津半小时通勤圈热门 985：01/03 组 661 分（2059 名），02 不限组 658 分（2331 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 661,
        minRank: 2059,
        includedMajors: '数学类（陈省身数学班）、理科试验班、工科试验班（计算机/AI/电子）、口腔/临床医学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 661,
        minRank: 2059,
        includedMajors: '经济学类、金融学类、法学、工商管理类（王牌经管法组）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 658,
        minRank: 2331,
        includedMajors: '人文社科试验班、外国语言文学类等常规不限组',
        tag: '普通',
      },
    ],
  },

  // 10. 天津大学
  tju: {
    universityId: 'tju',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '京津同城工科强校：02/03 组 651 分（3101 名），01 物化组 648 分（3461 名），工科性价比突出。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        minRank: 3101,
        includedMajors: '工科试验班（未来技术/精仪与光电信息/智能与计算/电气等热门工科）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 651,
        minRank: 3101,
        includedMajors: '建筑类、经济管理试验班、法学、社会科学试验班等',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 648,
        minRank: 3461,
        includedMajors: '工科试验班（化工能源与生命医药、智能制造与建造、海洋等）',
        tag: '普通',
      },
    ],
  },

  // 11. 武汉大学
  whu: {
    universityId: 'whu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '普通批 01/02/03 组 654–656 分（2540–2767 名），中外合办 04 组 618 分（8158 名）为 985 捡漏热点。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 656,
        minRank: 2540,
        includedMajors: '雷军班/弘毅学堂/计算机、人工智能、网安、遥感测绘、临床医学等核心理工医',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 656,
        minRank: 2540,
        includedMajors: '法学、经济学类（数理经济）、工商管理、新闻传播、人文科学试验班等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 654,
        minRank: 2767,
        includedMajors: '工科试验班（水利/电气/动力/测绘/电子信息常规理工组）',
        tag: '普通',
      },
      {
        groupCode: '06组',
        batch: '本科提前批A段',
        subjectReq: '政治',
        minScore: 652,
        minRank: 2999,
        includedMajors: '马克思主义理论等提前批限政治方向',
        tag: '提前批',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 618,
        minRank: 8158,
        includedMajors: '中外合作办学（建筑学/城乡规划等联合培养项目）',
        tag: '中外合办',
      },
    ],
  },

  // 12. 华中科技大学
  hust: {
    universityId: 'hust',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '02 主力工科/光电/计算机/AI 组 652 分（2999 名），03 组 645 分，01 历史组 639 分，中外合办 04/05 组 630–632 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 652,
        minRank: 2999,
        includedMajors: '计算机类、人工智能、电子信息类、光电信息、集成电路、电气、机械、临床八年制等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 645,
        minRank: 3841,
        includedMajors: '同济医学院常规临床/药学/预防医学及部分常规工科组',
        tag: '医学',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 639,
        minRank: 4674,
        includedMajors: '法学、经济学、新闻传播、人文社科类（限历史）',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 632,
        minRank: 5749,
        includedMajors: '中欧清洁与可再生能源/中外合作办学（生物科学/机械等）',
        tag: '中外合办',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 630,
        minRank: 6087,
        includedMajors: '中外合作办学（药学/生物医学工程方向）',
        tag: '中外合办',
      },
    ],
  },

  // 13. 中山大学
  sysu: {
    universityId: 'sysu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '粤港澳大湾区第一高校，在京 03 物化组 649 分（3332 名），01 不限组 647 分（3590 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 649,
        minRank: 3332,
        includedMajors: '计算机、人工智能、电子信息、微电子、临床医学（八年制/五年制）、数学物理等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 647,
        minRank: 3590,
        includedMajors: '经济学类（岭南学院）、工商管理（管理学院）、法学、人文社科类等',
        tag: '普通',
      },
    ],
  },

  // 14. 东南大学
  seu: {
    universityId: 'seu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '工科强校全校物化主力打包在 01 组，最低 655 分（2652 名），电子信息/计算机/建筑/自动化底蕴极强。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 655,
        minRank: 2652,
        includedMajors: '工科试验班（吴健雄学院/电子信息/计算机AI/自动化/建筑土木/未来技术等）',
        tag: '王牌/实验班',
      },
    ],
  },

  // 15. 电子科技大学
  uestc: {
    universityId: 'uestc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '清水河本部 01 组 653 分（2889 名），沙河校区普通组与格拉斯哥学院中外合办均在 649 分（3332 名），芯片/通信/AI 就业口碑极佳。',
    groups: [
      {
        groupCode: '01组(清水河)',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 653,
        minRank: 2889,
        includedMajors: '成电英才计划实验班、电子信息类、计算机、人工智能、集成电路等本部主力',
        tag: '王牌/实验班',
      },
      {
        groupCode: '沙河01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 649,
        minRank: 3332,
        includedMajors: '软件工程、微电子与示范性软件学院核心方向（沙河校区）',
        tag: '普通',
      },
      {
        groupCode: '沙河02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 649,
        minRank: 3332,
        includedMajors: '格拉斯哥学院中外合作办学（电子信息工程/通信工程/微电子）',
        tag: '中外合办',
      },
    ],
  },

  // 16. 西北工业大学
  nwpu: {
    universityId: 'nwpu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '航空航天航海 + 计算机/电子信息在京热度飙升：01 物化组 654 分（2767 名）。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 654,
        minRank: 2767,
        includedMajors: '航空航天类、计算机类、电子信息类、自动化、材料与柔性电子、总师型人才培养班等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 17. 国防科技大学
  nudt: {
    universityId: 'nudt',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '本科普通批招收“无军籍地方本科生”（01 组 649 分 / 3332 名，免体检政审压力）；生长军官本科另在提前批招生。',
    groups: [
      {
        groupCode: '01组(无军籍)',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 649,
        minRank: 3332,
        includedMajors: '计算机、人工智能、电子信息、自动化、航空航天等无军籍地方本科专业',
        tag: '王牌/实验班',
      },
    ],
  },

  // 18. 厦门大学
  xmu: {
    universityId: 'xmu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线',
    highlightNote:
      '02 组 647 分（3590 名）、03 组 646 分（3712 名），会计/经济/金融/电子/计算机在京稳居 646–647 档。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限 / 物理',
        minScore: 647,
        minRank: 3590,
        includedMajors: '会计学、经济学类、金融学、法学、统计学、工商管理类等王牌经管法',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 646,
        minRank: 3712,
        includedMajors: '电子信息类、计算机类、数学类、化学类、海洋科学、航空航天等理工大类',
        tag: '普通',
      },
    ],
  },

  // 19. 四川大学
  scu: {
    universityId: 'scu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '05 组（华西口腔/华西临床王牌组）高达 656 分（2540 名），06 组 651 分，常规不限/物化组可低至 618–626 分。',
    groups: [
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 656,
        minRank: 2540,
        includedMajors: '华西口腔医学（八年制/五年制）、华西临床医学（八年制）等全校王牌医学组',
        tag: '医学',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        minRank: 3101,
        includedMajors: '临床医学（五年制）、计算机/网安/电子信息等高分理工医组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 640,
        minRank: 4517,
        includedMajors: '数学、物理、软件工程、工科试验班等常规重点理工组',
        tag: '普通',
      },
      {
        groupCode: '08组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 632,
        minRank: 5749,
        includedMajors: '匹兹堡学院中外合作办学（工业工程/机械/材料/计算机相关）',
        tag: '中外合办',
      },
      {
        groupCode: '01/03组',
        batch: '本科普通批',
        subjectReq: '不限 / 政治',
        minScore: 626,
        minRank: 6740,
        includedMajors: '法学、经济学、汉语言文学、国际政治等人文社科组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 625,
        minRank: 6896,
        includedMajors: '药学、护理/医技、化工/轻工/材料等亲民门槛理工组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 618,
        minRank: 8158,
        includedMajors: '外语类、旅游管理等不限选科常规组',
        tag: '普通',
      },
    ],
  },

  // 20. 华南理工大学
  scut: {
    universityId: 'scut',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '华南工科强校在京性价比极高：03 高分物化组 638 分（4834 名），02 物化组 636 分，01 不限组 629 分（6251 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 638,
        minRank: 4834,
        includedMajors: '工科试验班（广州国际校区：AI/微电子/机器人/智能制造/数据科学等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 636,
        minRank: 5139,
        includedMajors: '计算机类、电子信息类、电气、自动化、建筑学、材料化工等主力工科',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 629,
        minRank: 6251,
        includedMajors: '经济学类、工商管理类、法学、新闻传播等不限选科组',
        tag: '普通',
      },
    ],
  },

  // 21. 大连理工大学
  dlut: {
    universityId: 'dlut',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '主校区 01 物化组 651 分（3101 名），中外合办 02/03 组 629–635 分；盘锦校区 608–623 分（拿同款大工 985 毕业证）。',
    groups: [
      {
        groupCode: '01组(主校区)',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        minRank: 3101,
        includedMajors: '电子信息类、计算机、人工智能、未来技术/拔尖创新班、机械、化工等主校区主力',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组(主校区)',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 635,
        minRank: 5304,
        includedMajors: '中日/中白等主校区中外合作办学工科项目',
        tag: '中外合办',
      },
      {
        groupCode: '03组(主校区)',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 629,
        minRank: 6251,
        includedMajors: '主校区中外合作办学（工程力学/应用物理等）',
        tag: '中外合办',
      },
      {
        groupCode: '盘锦02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 623,
        minRank: 7249,
        includedMajors: '盘锦校区主力理工科（与主校区同证）',
        tag: '普通',
      },
      {
        groupCode: '盘锦01组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 615,
        minRank: 8721,
        includedMajors: '盘锦校区商科/经管类（限物理）',
        tag: '普通',
      },
      {
        groupCode: '盘锦03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 608,
        minRank: 10111,
        includedMajors: '盘锦校区莱斯特国际学院（中外合作办学）',
        tag: '中外合办',
      },
    ],
  },

  // 22. 山东大学
  sdu: {
    universityId: 'sdu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '02 物化组 646 分（3712 名，覆盖齐鲁医学/数学/计算机/电气），01 不限组 632 分（5749 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 646,
        minRank: 3712,
        includedMajors: '数学类、计算机、人工智能、电子信息、电气、临床医学（齐鲁医学堂/5+3）等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 632,
        minRank: 5749,
        includedMajors: '法学、经济学类、中国语言文学、历史学、工商管理等不限选科组',
        tag: '普通',
      },
    ],
  },

  // 23. 中南大学
  csu: {
    universityId: 'csu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '湘雅医学 + 计算机/轨道交通/冶金材料主力物化 04 组 646 分（3712 名）。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 646,
        minRank: 3712,
        includedMajors: '临床医学（湘雅八年制/五年制）、口腔医学、计算机、自动化、交通运输、材料冶金等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 24. 华东师范大学
  ecnu: {
    universityId: 'ecnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '上海 985 热门校：02 政治组 647 分（3590 名），01 不限组与 03 物化组同为 645 分（3841 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 647,
        minRank: 3590,
        includedMajors: '政治学、思想政治教育、国际政治等限政治方向',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 645,
        minRank: 3841,
        includedMajors: '软件工程、计算机、人工智能、数据科学、统计学、数学、心理学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 645,
        minRank: 3841,
        includedMajors: '汉语言文学、经济学类、金融学、法学、教育学、新闻传播等',
        tag: '普通',
      },
    ],
  },

  // 25. 重庆大学
  cqu: {
    universityId: 'cqu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '01 顶尖工科/电气/计算机组 640 分（4517 名），02 常规工科组 634 分，03 中外合办（辛辛那提）627 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 640,
        minRank: 4517,
        includedMajors: '电气工程、计算机、人工智能、电子信息、弘深书院拔尖班等主力高分组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 634,
        minRank: 5441,
        includedMajors: '工科试验班（建筑/土木/机械/能源/材料常规工科）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 627,
        minRank: 6561,
        includedMajors: '重庆大学-辛辛那提大学联合学院（中外合作办学：电气/机械带薪实习项目）',
        tag: '中外合办',
      },
    ],
  },

  // 26. 吉林大学
  jlu: {
    universityId: 'jlu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '在京投放 8 个专业组：08/02 高分组（法学/临床/唐敖庆）642–643 分，常规物化/不限组 625–631 分即可入读 985。',
    groups: [
      {
        groupCode: '08组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 643,
        minRank: 4102,
        includedMajors: '唐敖庆理科试验班、计算机/AI、临床医学（5+3一体化）等顶尖高分组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 642,
        minRank: 4245,
        includedMajors: '法学（五院四系王牌）、经济学类等高分不限组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 639,
        minRank: 4674,
        includedMajors: '电子信息类、软件工程、口腔医学等重点理工医组',
        tag: '普通',
      },
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 638,
        minRank: 4834,
        includedMajors: '车辆工程、机械、自动化、通信工程等主力工科组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 631,
        minRank: 5919,
        includedMajors: '考古学、历史学等王牌人文学科（限历史）',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 630,
        minRank: 6087,
        includedMajors: '化学、地学、材料、药学等常规物化组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 626,
        minRank: 6740,
        includedMajors: '工商管理、行政管理、外语、新闻等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 625,
        minRank: 6896,
        includedMajors: '金融工程、信息管理等（限物理）',
        tag: '普通',
      },
    ],
  },

  // 27. 湖南大学
  hnu: {
    universityId: 'hnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '02 物理组 634 分（5441 名），04 物化组 631 分（5919 名），01/03 不限与历史组 627 分，985 性价比高。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 634,
        minRank: 5441,
        includedMajors: '金融学、经济学、工业设计、信息管理等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 631,
        minRank: 5919,
        includedMajors: '计算机、人工智能、电气、车辆/机械、土木建筑、化学等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01/03组',
        batch: '本科普通批',
        subjectReq: '不限 / 历史',
        minScore: 627,
        minRank: 6561,
        includedMajors: '法学、会计学、工商管理、新闻传播、岳麓书院人文类等',
        tag: '普通',
      },
    ],
  },

  // 28. 兰州大学
  lzu: {
    universityId: 'lzu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '老牌基础学科 985：02/03 组 622 分（7440 名），01 不限组 618 分（8158 名），保研率高、620 分段高性价比 985。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 622,
        minRank: 7440,
        includedMajors: '化学（萃英班）、物理学、核工程、草学/生态、计算机、临床医学等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 622,
        minRank: 7440,
        includedMajors: '历史学、汉语言文学、敦煌学相关人文组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 618,
        minRank: 8158,
        includedMajors: '经济学类、管理类、法学、新闻传播、外语等',
        tag: '普通',
      },
    ],
  },

  // 29. 西安电子科技大学
  xidian: {
    universityId: 'xidian',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '两电一邮“西电”在京 02 主力电子/计算机/芯片组 640 分（4517 名），中外合办 623–626 分，01 历史组 602 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 640,
        minRank: 4517,
        includedMajors: '电子信息类、计算机类、人工智能、集成电路、网络安全、通信工程等绝对王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 626,
        minRank: 6740,
        includedMajors: '中外合作办学（通信工程/电子信息工程中英合作项目）',
        tag: '中外合办',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 623,
        minRank: 7249,
        includedMajors: '中外合作办学（限物理信息/管理合作项目）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 602,
        minRank: 11426,
        includedMajors: '人文与社科方向（限历史）',
        tag: '普通',
      },
    ],
  },

  // 30. 上海财经大学
  shufe: {
    universityId: 'shufe',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '国内财经第一梯队，在京 4 个专业组集中在 635–640 分（4517–5304 名），较前几年回调明显，性价比上升。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 640,
        minRank: 4517,
        includedMajors: '会计学、金融学、经济学、法学、财政学等主力财经专业',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02/03组',
        batch: '本科普通批',
        subjectReq: '物理 / 政治',
        minScore: 639,
        minRank: 4674,
        includedMajors: '金融工程、量化金融、统计学类（限物理）及思政相关组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 635,
        minRank: 5304,
        includedMajors: '数字经济/计算机与金融科技、数据科学、数学类（限物化）',
        tag: '普通',
      },
    ],
  },

  // 31. 西南财经大学
  swufe: {
    universityId: 'swufe',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '两财一贸之外最强 211 财经：普通批 617–622 分（7440–8325 名），中外合办 601–604 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 622,
        minRank: 7440,
        includedMajors: '金融学、会计学（CPA/ACCA）、经济学、法学等王牌专业',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 618,
        minRank: 8158,
        includedMajors: '金融工程、金融科技、保险精算、经济统计学（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 617,
        minRank: 8325,
        includedMajors: '计算机科学与技术、人工智能、大数据与金融数学（限物化）',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 604,
        minRank: 10979,
        includedMajors: '特拉华数据科学学院/中外合作办学（不限选科）',
        tag: '中外合办',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 601,
        minRank: 11659,
        includedMajors: '中外合作办学（信息管理/大数据金融，限物理）',
        tag: '中外合办',
      },
    ],
  },

  // 32. 西南政法大学
  swupl: {
    universityId: 'swupl',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '“五院四系”法学重镇，在京 01/02 组同为 626 分（6740 名），法学就业在司法系统与律所口碑极硬。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 626,
        minRank: 6740,
        includedMajors: '法学（主力王牌）、知识产权、新闻传播、经管等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 626,
        minRank: 6740,
        includedMajors: '中外合作办学（法学中英合作项目）',
        tag: '中外合办',
      },
    ],
  },

  // 33. 南京医科大学
  njmu: {
    universityId: 'njmu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '华东强实力双一流医科：02 物化医学组 585 分（15321 名），01 不限组 581 分（16250 名），580–600 分学医高性价比选择。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        minRank: 15321,
        includedMajors: '临床医学、口腔医学、预防医学（A+王牌）、药学、生物医学工程等',
        tag: '医学',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 581,
        minRank: 16250,
        includedMajors: '公共事业管理（卫生）、健康服务与管理等不限选科专业',
        tag: '普通',
      },
    ],
  },

  // 34. 南京航空航天大学
  nuaa: {
    universityId: 'nuaa',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '国防七子之一：02 顶尖航空航天/计算机/AI 组高达 651 分（3101 名），03 常规物化组 633 分，中外合办 625–626 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        minRank: 3101,
        includedMajors: '长空创新班、飞行器设计与工程、计算机、人工智能、集成电路等顶尖工科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 633,
        minRank: 5597,
        includedMajors: '电子信息类、自动化、能源动力、机械、交通运输、民航等主力工科组',
        tag: '普通',
      },
      {
        groupCode: '04/05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 625,
        minRank: 6896,
        includedMajors: '中外合作办学项目（电子/机械/航空合作方向，625–626 分）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 616,
        minRank: 8526,
        includedMajors: '法学、人文社科类（限历史）',
        tag: '普通',
      },
    ],
  },

  // 35. 南京理工大学
  njust: {
    universityId: 'njust',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '国防七子之一：03 主力物化工科/电类/计算机组 630 分（6087 名），物理/中外合办组 608–612 分，性价比高。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 630,
        minRank: 6087,
        includedMajors: '计算机、人工智能、电子信息、兵器/机械、自动化、光电、化工材料等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 612,
        minRank: 9327,
        includedMajors: '经管与工业工程类（限物理）',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 611,
        minRank: 9523,
        includedMajors: '中法工程师学院中外合作办学（机械/材料等）',
        tag: '中外合办',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 608,
        minRank: 10111,
        includedMajors: '限物理常规管理/信息类组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 607,
        minRank: 10332,
        includedMajors: '法学、公共管理等人文社科（限历史）',
        tag: '普通',
      },
    ],
  },

  // 36. 武汉理工大学
  whut: {
    universityId: 'whut',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '建材/汽车/交通/计算机强 211：01 不限组 611 分，02 主力物化组 607 分（10332 名），中外合办 603–606 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 611,
        minRank: 9523,
        includedMajors: '经济学、法学、工商管理、新闻传播等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 607,
        minRank: 10332,
        includedMajors: '车辆工程、计算机、自动化、材料科学、船舶与海洋、交通物流等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        minRank: 10538,
        includedMajors: '中外合作办学（车辆工程/计算机等物化方向）',
        tag: '中外合办',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 603,
        minRank: 11195,
        includedMajors: '中外合作办学（金融学等不限选科方向）',
        tag: '中外合办',
      },
    ],
  },

  // 37. 南京邮电大学
  njupt: {
    universityId: 'njupt',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '“双一流”信息通信强校：01 物化组 610 分（9714 名），长三角华为/运营商/芯片校招认可度极高。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 610,
        minRank: 9714,
        includedMajors: '通信工程、电子信息、计算机、人工智能、集成电路、信息安全等主力电子信息类',
        tag: '王牌/实验班',
      },
    ],
  },

  // 38. 杭州电子科技大学
  hdu: {
    universityId: 'hdu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '“IT 就业神校”：03 物化主力计算机/电类组 606 分（10538 名），02 不限组 596 分，01 组 554 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        minRank: 10538,
        includedMajors: '计算机科学与技术、电子信息工程、集成电路、通信、自动化等绝对王牌',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 596,
        minRank: 12777,
        includedMajors: '会计学、财务管理、经济学等杭电传统优势财经方向',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限/特定',
        minScore: 554,
        minRank: 23002,
        includedMajors: '其他常规本科专业组',
        tag: '普通',
      },
    ],
  },

  // 39. 上海科技大学
  shanghaitech: {
    universityId: 'shanghaitech',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京提前批 A 段投档线（综合评价）',
    highlightNote:
      '上科大在京实行「校园开放日加分 + 高考成绩」综合评价，提前批 A 段 01 组最低综合录取分 654 分（须提前报名校园开放日）。',
    groups: [
      {
        groupCode: '01组(综评)',
        batch: '本科提前批A段',
        subjectReq: '物+化',
        minScore: 654,
        includedMajors: '计算机、人工智能、电子信息、生物医学、材料与物理等（综合成绩=高考分+校园开放日加分）',
        tag: '提前批',
      },
    ],
  },

  // 40. 南方科技大学
  sustech: {
    universityId: 'sustech',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 南方科技大学在京综合评价录取公告',
    highlightNote:
      '南科大在京采用本科提前批「631 综合评价」（高考 60% + 校测 30% + 高中平时 10%），2025 年综合成绩最低约 84.87 分（须高三春季提前报名参加机试/面试）。',
    groups: [],
  },

  // 41. 东北大学
  neu: {
    universityId: 'neu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '自动化/计算机/软件强 985：03 物化组 636 分（5139 名），02 物理组 622 分（7440 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 636,
        minRank: 5139,
        includedMajors: '自动化（A类王牌）、计算机类、软件工程、人工智能、机器人、冶金材料等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 622,
        minRank: 7440,
        includedMajors: '工业工程、信息管理与信息系统、经管类（限物理）',
        tag: '普通',
      },
    ],
  },

  // 42. 中国海洋大学
  ouc: {
    universityId: 'ouc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '青岛海滨 985：普通批 622–624 分（7064–7440 名），中外合办物化 04 组 610 分（9714 名）。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 625,
        minRank: 6896,
        includedMajors: '海德学院中外合作办学（不限选科方向）',
        tag: '中外合办',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 624,
        minRank: 7064,
        includedMajors: '海洋科学、计算机、人工智能、电子信息、大气科学、药学、食品等主力理工',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 622,
        minRank: 7440,
        includedMajors: '法学、会计学、经济学、新闻传播、外语等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 610,
        minRank: 9714,
        includedMajors: '海德学院中外合作办学（生物技术/食品/数学，限物化）',
        tag: '中外合办',
      },
    ],
  },

  // 43. 西北农林科技大学
  nwafu: {
    universityId: 'nwafu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '985 在京最低门槛之一：普通批 03 物化组 604 分（10979 名），中外合办 05 组 586 分（15084 名）即可拿到 985 学历。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化+生',
        minScore: 617,
        minRank: 8325,
        includedMajors: '生物科学、动物医学、生命科学拔尖创新班等（限物化生）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 610,
        minRank: 9714,
        includedMajors: '农林经济管理、法学、工商管理、英语等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 609,
        minRank: 9914,
        includedMajors: '金融学、信息管理等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        minRank: 10979,
        includedMajors: '计算机、人工智能、水利水电、食品、葡萄酒工程、智慧农业等主力工农组',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 586,
        minRank: 15084,
        includedMajors: '中外合作办学（食品科学与工程/环境科学等）',
        tag: '中外合办',
      },
    ],
  },
};
