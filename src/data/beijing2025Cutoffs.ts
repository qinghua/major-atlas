import { ProvinceCode } from '../types/graph';
import { BEIJING_2025_CUTOFFS_EXTRA_1 } from './beijing2025CutoffsExtra1';
import { BEIJING_2025_CUTOFFS_EXTRA_2 } from './beijing2025CutoffsExtra2';
import { BEIJING_2026_CUTOFFS } from './beijing2026Cutoffs';

export interface AdmissionGroupRow {
  groupCode: string;
  batch: '本科普通批' | '本科提前批A段' | '本科提前批B段';
  subjectReq: string;
  minScore: number;
  avgScore?: number;
  maxScore?: number;
  minRank?: number;
  includedMajors: string;
  tag?: '普通' | '王牌/实验班' | '中外合办' | '医学' | '提前批';
}

export interface MajorCutoffRow {
  majorName: string;
  subjectReq: string;
  minScore?: number;
  avgScore?: number;
  maxScore?: number;
  minRank?: number;
  note?: string;
}

export interface UniversityYearCutoffRecord {
  universityId: string;
  provinceCode: ProvinceCode;
  year: 2025 | 2026;
  granularity: '专业组+代表分专业' | '院校专业组';
  sourceLabel: string;
  highlightNote?: string;
  groups: AdmissionGroupRow[];
  majorCutoffs?: MajorCutoffRow[];
}

/**
 * 2025 年北京市 31 所覆盖高校真实录取投档线（院校专业组 + 已公开代表分专业实录分）
 * 数据口径：2025 年北京教育考试院本科普通批/提前批投档线及各高校官方本科招录公开统计
 * 说明：
 * - 北京实行“3+3”综合改革，满分 750 分，2025 年实考约 6.54 万人，特控线 519 分，本科线 430 分。
 * - 仅录入 2025 年已公开可核对的真实专业组/分专业数据，不作估算凑数；2026 年数据待 2026 年 8–9 月录取结束后更新。
 */
export const BEIJING_2025_CUTOFFS_LOCAL: Record<
  string,
  UniversityYearCutoffRecord
> = {
  // 1. 清华大学
  tsinghua: {
    universityId: 'tsinghua',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 清华本科招录汇总',
    highlightNote:
      '普通批 01 组（不限）689 分、02 组（物+化）685 分；提前批 05/06 组覆盖定向与核/马克思主义理论等专项。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 689,
        minRank: 303,
        includedMajors: '文理通识、经济金融与管理、法学、人文社科与架构类等',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 685,
        minRank: 461,
        includedMajors: '理科/工科试验班（计算机、电子、自动化、数理、临床协和八年制等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '05组',
        batch: '本科提前批A段',
        subjectReq: '物+化',
        minScore: 684,
        minRank: 503,
        includedMajors: '定向工科/国防与国家专项类方向',
        tag: '提前批',
      },
      {
        groupCode: '06组',
        batch: '本科提前批A段',
        subjectReq: '不限/指定',
        minScore: 671,
        minRank: 1244,
        includedMajors: '提前批专项/马克思主义理论等定向类',
        tag: '提前批',
      },
    ],
  },

  // 2. 北京大学
  pku: {
    universityId: 'pku',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 北大本科招录汇总',
    highlightNote:
      '校本部普通批 686–697 分（前 419 名内）；医学部单列代码招生，01/03/04/05 组 664–670 分（前 1800 名内）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 697,
        minRank: 136,
        includedMajors: '校本部高分热门不限选科大类（光华、元培、法学、经管等核心组）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 687,
        minRank: 385,
        includedMajors: '校本部理科试验班类、数学、物理、信息科学技术、工科类等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 686,
        minRank: 419,
        includedMajors: '校本部人文社科试验班类、法学、经济学类等',
        tag: '普通',
      },
      {
        groupCode: '医学部03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 670,
        minRank: 1328,
        includedMajors: '临床医学（八年制/五年制）、口腔医学等核心医学专业',
        tag: '医学',
      },
      {
        groupCode: '医学部04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 668,
        minRank: 1474,
        includedMajors: '基础医学、药学、预防医学等医学大类',
        tag: '医学',
      },
      {
        groupCode: '医学部01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 667,
        minRank: 1552,
        includedMajors: '医学英语等不限选科医学相关专业',
        tag: '医学',
      },
      {
        groupCode: '医学部05组',
        batch: '本科普通批',
        subjectReq: '物+化/生物',
        minScore: 664,
        minRank: 1800,
        includedMajors: '护理学、医学技术类等',
        tag: '医学',
      },
    ],
  },

  // 3. 中国人民大学
  ruc: {
    universityId: 'ruc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '普通批 01/03 组同为 671 分（1244 名），02 组 670 分；提前批 A 段（小语种/专项等）668 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 671,
        minRank: 1244,
        includedMajors: '法学、金融学类、经济学类、工商管理类、人文社科试验班等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 671,
        minRank: 1244,
        includedMajors: '理科试验班（人工智能、数据科学、统计学、数学、计算机等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 670,
        minRank: 1328,
        includedMajors: '政治学、国际政治、马克思主义理论、中共党史等限政治专业',
        tag: '普通',
      },
      {
        groupCode: '06/07组',
        batch: '本科提前批A段',
        subjectReq: '不限',
        minScore: 668,
        minRank: 1474,
        includedMajors: '外语小语种等提前批招生专业',
        tag: '提前批',
      },
    ],
  },

  // 4. 北京航空航天大学
  buaa: {
    universityId: 'buaa',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北航招生办投档统计 / 北京教育考试院',
    highlightNote:
      '北航在京工科主力打包在 02 物化组（最低 665 / 平均 670.47，前 1732 名）；中外合办 03 组 651 分（3101 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 665,
        avgScore: 670.47,
        minRank: 1732,
        includedMajors: '工科试验班类（航空航天、信息/计算机、未来空天领军、理科试验班等主力大类）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 653,
        avgScore: 656.28,
        minRank: 2889,
        includedMajors: '社会科学试验班（经济学、行政管理、法学及人工智能+法学/行管双学位等）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        avgScore: 653.13,
        minRank: 3101,
        includedMajors: '中外合作办学（中法工程师学院 / 杭州国际校园相关方向）',
        tag: '中外合办',
      },
      {
        groupCode: '提前批',
        batch: '本科提前批A段',
        subjectReq: '物理/指定',
        minScore: 564,
        avgScore: 603.09,
        includedMajors: '飞行技术（民航飞行学员，需提前体检政审）',
        tag: '提前批',
      },
    ],
  },

  // 5. 北京理工大学
  bit: {
    universityId: 'bit',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '02 组（徐特立/未来精工拔尖班）高达 671 分（1244 名），03 组（主力信息/计算机/电子/自动化）664 分（1800 名）。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 671,
        minRank: 1244,
        includedMajors: '徐特立英才班、未来精工技术班、卓越班等顶尖拔尖工科试验班',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 664,
        minRank: 1800,
        includedMajors: '工科试验班（信息科学技术、计算机、人工智能、电子、自动化、宇航与机电等）',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限/历史',
        minScore: 654,
        minRank: 2767,
        includedMajors: '社会科学试验班、经管法与人文方向',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 640,
        minRank: 4517,
        includedMajors: '中外合作办学（珠海校区相关工科项目）',
        tag: '中外合办',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 633,
        minRank: 5597,
        includedMajors: '中外合作办学（不限选科方向）',
        tag: '中外合办',
      },
    ],
  },

  // 6. 北京师范大学
  bnu: {
    universityId: 'bnu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '北京校区普通批 5 个专业组集中在 652–662 分（约 1961–2999 名），分差紧凑。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 662,
        minRank: 1961,
        includedMajors: '理科试验班、人工智能/数据科学、心理/脑科学等高分理工组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 660,
        minRank: 2153,
        includedMajors: '人文科学试验班（汉语言文学、历史等）、教育学、经管法等',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化/生',
        minScore: 659,
        minRank: 2246,
        includedMajors: '化学、生物科学、环境与地理相关理科组',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 657,
        minRank: 2445,
        includedMajors: '心理学、经济与工商管理、数学与统计类（限物理）',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 652,
        minRank: 2999,
        includedMajors: '外国语言文学等特定语种或分列不限组',
        tag: '普通',
      },
    ],
  },

  // 7. 中国农业大学
  cau: {
    universityId: 'cau',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '03 组（计算机/电子/数学/工科试验班）638 分，01/02 普通组 636 分（5139 名），04 中外合办组 609 分性价比较高。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 638,
        minRank: 4834,
        includedMajors: '计算机、电子信息、数学、机械、水利等工科及理科试验班',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 636,
        minRank: 5139,
        includedMajors: '经济学类、工商管理类、法学、社会学等人文社科专业',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 636,
        minRank: 5139,
        includedMajors: '生物科学、食品科学与工程、动物医学、农学等特色强项专业',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 609,
        minRank: 9914,
        includedMajors: '中外合作办学（传播学、农林经济管理、经济学等）',
        tag: '中外合办',
      },
    ],
  },

  // 8. 北京邮电大学
  bupt: {
    universityId: 'bupt',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京邮电大学本科招生网 / 北京教育考试院',
    highlightNote:
      '02 组（计算机/未来学院元班）663 分比肩部分 985，03 主力通信/计算机/AI 组 651 分（3101 名），中外合办国际学院 641 分、海南学院 628 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 663,
        minRank: 1882,
        includedMajors: '计算机类（元班）、未来学院本硕博贯通拔尖创新班等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        minRank: 3101,
        includedMajors: '通信工程、计算机科学与技术、人工智能、电子信息、网安等校本部主力工科',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 641,
        minRank: 4368,
        includedMajors: '国际学院（中外合作办学，电信工程及管理、物联网、智能科学与技术等）',
        tag: '中外合办',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 637,
        minRank: 4989,
        includedMajors: '经管、法学、数字媒体与人文社科类专业',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '不限/物化',
        minScore: 628,
        minRank: 6399,
        includedMajors: '玛丽女王海南学院（中外合作办学，信息与计算科学、数字媒体技术等）',
        tag: '中外合办',
      },
    ],
  },

  // 9. 中央财经大学
  cufe: {
    universityId: 'cufe',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '普通批 01 组（不限）643 分（4102 名），02/03 组（限物理/物化）640 分（4517 名），中外合办 04 组 632 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 643,
        minRank: 4102,
        includedMajors: '金融学、会计学、财政学类、经济学类、法学（财经法学）等主力专业',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02/03组',
        batch: '本科普通批',
        subjectReq: '物理/物+化',
        minScore: 640,
        minRank: 4517,
        includedMajors: '金融工程、精算学、金融科技、统计学、数据科学与大数据技术、计算机类等',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 632,
        minRank: 5749,
        includedMajors: '中外合作办学（国际经济与贸易/国际贸易与金融风险管理方向）',
        tag: '中外合办',
      },
    ],
  },

  // 10. 对外经济贸易大学
  uibe: {
    universityId: 'uibe',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '在京按选科细分 6 个专业组，02/04 组 648–649 分（前 3461 名），普通物化 05 组 636 分，中外合办 06 组 627 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 649,
        minRank: 3332,
        includedMajors: '金融学、法学（涉外卓越法治人才实验班）、国际经济与贸易等王牌高分组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 648,
        minRank: 3461,
        includedMajors: '金融工程、金融科技、量化与大数据实验班等（限物理）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 644,
        minRank: 3976,
        includedMajors: '经济学类、工商管理类、商务英语、小语种等常规不限组',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 639,
        minRank: 4674,
        includedMajors: '信息管理与信息系统、电子商务、经济统计学等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 636,
        minRank: 5139,
        includedMajors: '数据科学与大数据技术、人工智能、精算学等（限物化）',
        tag: '普通',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 627,
        minRank: 6561,
        includedMajors: '中外合作办学（信息与计算科学/金融数学方向）',
        tag: '中外合办',
      },
    ],
  },

  // 11. 中国政法大学
  cupl: {
    universityId: 'cupl',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '01 组（王牌法学实验班/涉外法治方向）高达 667 分（1552 名），其余专业组阶梯落在 646–659 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 667,
        minRank: 1552,
        includedMajors: '法学（法学人才培养模式改革实验班 / 涉外法治 / 双学士学位顶尖项目）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限/历史',
        minScore: 659,
        minRank: 2246,
        includedMajors: '法学主力方向与政法双学位特色组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '政治/不限',
        minScore: 656,
        minRank: 2540,
        includedMajors: '政治学与行政学、国际政治、思想政治教育及相关法政专业',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 654,
        minRank: 2767,
        includedMajors: '经济学、工商管理、金融工程、新闻传播等人文社科专业',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '不限/指定',
        minScore: 646,
        minRank: 3712,
        includedMajors: '外语、社会学、哲学等其他常规本科专业组',
        tag: '普通',
      },
    ],
  },

  // 12. 北京协和医学院
  pumc: {
    universityId: 'pumc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '临床医学(八年制)纳入清华大学代码招生（见清华 02 组）；协和独立代码普通批 01 组（卓越护理/药学等）653 分，02 组（护理学）567 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 653,
        minRank: 2889,
        includedMajors: '协和独立代码普通批高分医药特色班/试点项目（临床八年制在清华 02 组）',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '化学/物化',
        minScore: 567,
        minRank: 19705,
        includedMajors: '护理学（协和护理本科，北京户籍考入协和体系的特色通道）',
        tag: '医学',
      },
    ],
  },

  // 13. 首都医科大学
  ccmu: {
    universityId: 'ccmu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '专业组+代表分专业',
    sourceLabel: '2025 首都医科大学本科招生网 / 北京教育考试院',
    highlightNote:
      '校内分差极大：顶尖阶平班平均分 658–662 分（直逼 985 顶校），常规临床/口腔 614 分起，预防/医技/护理可低至 548–560 分。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 614,
        minRank: 8923,
        includedMajors: '临床医学（阶平班 / 5+3 一体化 / 五年制）、口腔医学、儿科学等核心医学',
        tag: '医学',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 591,
        minRank: 13897,
        includedMajors: '基础医学、眼视光医学、精神医学、中医学等医学大类',
        tag: '医学',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 582,
        minRank: 16019,
        includedMajors: '公共事业管理（卫生管理）、法学（卫生法学）等不限选科专业',
        tag: '普通',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 574,
        minRank: 17970,
        includedMajors: '临床药学、药学、预防医学等',
        tag: '医学',
      },
      {
        groupCode: '08组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 560,
        minRank: 21423,
        includedMajors: '医学影像技术、医学检验技术、康复治疗学等医学技术类',
        tag: '医学',
      },
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 555,
        minRank: 22748,
        includedMajors: '生物医学工程、假肢矫形工程等医工方向',
        tag: '普通',
      },
      {
        groupCode: '02/09组',
        batch: '本科普通批',
        subjectReq: '物理 / 物+化',
        minScore: 553,
        minRank: 23262,
        includedMajors: '智能医学工程 / 相关医技与理科专业',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '化学',
        minScore: 548,
        minRank: 24611,
        includedMajors: '护理学、助产学等（限化学）',
        tag: '医学',
      },
    ],
    majorCutoffs: [
      {
        majorName: '临床医学（阶平班 · 本博贯通）',
        subjectReq: '物+化',
        avgScore: 662,
        maxScore: 669,
        note: '首医校内分数天花板，临床顶尖培养班',
      },
      {
        majorName: '口腔医学（阶平班 · 本博贯通）',
        subjectReq: '物+化',
        avgScore: 658,
        maxScore: 671,
        note: '2025 在京最高录到 671 分',
      },
    ],
  },

  // 14. 华北电力大学（北京校部）
  ncepu: {
    universityId: 'ncepu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '专业组+代表分专业',
    sourceLabel: '2025 华北电力大学本科招生网 / 北京教育考试院',
    highlightNote:
      '电气工程及其自动化 2025 最低约 639 分（最高 649），智能电网 635、通信 630；进校门槛 03 物化组 623 分、01 历史组 612 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 623,
        minRank: 7249,
        includedMajors: '电气工程及其自动化、智能电网、能源动力、计算机、通信、自动化等主力工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 619,
        minRank: 7983,
        includedMajors: '信息管理、工程管理、工商管理类（限物理）',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 612,
        minRank: 9327,
        includedMajors: '法学、行政管理、英语等人文社科专业',
        tag: '普通',
      },
    ],
    majorCutoffs: [
      {
        majorName: '电气工程及其自动化',
        subjectReq: '物+化',
        minScore: 639,
        maxScore: 649,
        note: '全校绝对王牌，国家电网直通核心专业',
      },
      {
        majorName: '智能电网信息工程',
        subjectReq: '物+化',
        minScore: 635,
        note: '电网信息化交叉王牌',
      },
      {
        majorName: '通信工程',
        subjectReq: '物+化',
        minScore: 630,
      },
      {
        majorName: '计算机科学与技术 / 软件工程',
        subjectReq: '物+化',
        minScore: 619,
        maxScore: 621,
        note: '2025 分专业最低落点 619–621 分区间',
      },
    ],
  },

  // 15. 北京交通大学
  bjtu: {
    universityId: 'bjtu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '专业组+代表分专业',
    sourceLabel: '2025 北京交通大学招录数据 / 北京教育考试院',
    highlightNote:
      '詹天佑学院信息类 651 分（最高 660）、智能类 650 分；普通主力物化组 640 分（4517 名）；威海校区中外合办 617 分。',
    groups: [
      {
        groupCode: '詹天佑信息类',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 651,
        maxScore: 660,
        minRank: 3101,
        includedMajors: '理科试验班类（詹天佑本研贯通：计算机、通信工程、信息安全等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '詹天佑智能类',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 650,
        maxScore: 654,
        minRank: 3203,
        includedMajors: '理科试验班类（詹天佑本研贯通：轨道交通信号、交通运输、电气等）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '普通物化组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 640,
        maxScore: 651,
        minRank: 4517,
        includedMajors: '计算机类、电子信息类、交通运输类、自动化类、理科试验班等',
        tag: '普通',
      },
      {
        groupCode: '不限科目组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 635,
        maxScore: 641,
        minRank: 5304,
        includedMajors: '法学、文科试验班类（经管、会计、金融等）',
        tag: '普通',
      },
      {
        groupCode: '本部中外合办',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 624,
        maxScore: 635,
        minRank: 7064,
        includedMajors: '交通运输、机械电子工程、纳米材料与技术等本部中外合办（各组 624–631 分）',
        tag: '中外合办',
      },
      {
        groupCode: '威海校区合办',
        batch: '本科普通批',
        subjectReq: '物+化 / 不限',
        minScore: 617,
        maxScore: 631,
        minRank: 8325,
        includedMajors: '威海校区中外合作办学（计算机、通信工程、会计学等）',
        tag: '中外合办',
      },
    ],
  },

  // 16. 中国传媒大学
  cuc: {
    universityId: 'cuc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '06 物化组最高 631 分（5919 名），主力不限组 622–628 分，海南国际学院中外合办（08 组）585 分。',
    groups: [
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 631,
        minRank: 5919,
        includedMajors: '智能科学与技术、大数据、数字媒体技术、通信与计算媒体等王牌理工组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 628,
        minRank: 6399,
        includedMajors: '新闻传播学类、网络与新媒体、传播学、广告学等王牌传媒组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 625,
        minRank: 6896,
        includedMajors: '广播电视工程、电子信息工程、软件工程等工科专业',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 623,
        minRank: 7249,
        includedMajors: '法学、经济学类、文化产业管理、汉语言文学等',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 622,
        minRank: 7440,
        includedMajors: '外语类、编辑出版等常规不限选科组',
        tag: '普通',
      },
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 618,
        minRank: 8158,
        includedMajors: '中外合作办学（不限选科，传播/创意媒体方向）',
        tag: '中外合办',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 617,
        minRank: 8325,
        includedMajors: '数据科学、信息安全等理工分组',
        tag: '普通',
      },
      {
        groupCode: '10组',
        batch: '本科提前批A段',
        subjectReq: '不限',
        minScore: 611,
        minRank: 9523,
        includedMajors: '小语种等提前批专业',
        tag: '提前批',
      },
      {
        groupCode: '08组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        minRank: 15321,
        includedMajors: '海南国际学院中外合作办学（智能科学与技术等，物化）',
        tag: '中外合办',
      },
    ],
  },

  // 17. 北京外国语大学
  bfsu: {
    universityId: 'bfsu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '普通批 01/02/03 组 629–635 分（5304–6251 名），其中限政治的 02 组（外交/国际关系）最高 635 分。',
    groups: [
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 635,
        minRank: 5304,
        includedMajors: '外交学、国际政治、国际组织与全球治理等涉外王牌方向',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 631,
        minRank: 5919,
        includedMajors: '计算机科学与技术、大数据管理与应用等“外语+科技”复合专业',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 629,
        minRank: 6251,
        includedMajors: '英语、翻译、法学、国际经济与贸易、金融学、新闻学等主力不限组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '政治',
        minScore: 619,
        minRank: 7983,
        includedMajors: '中外合作办学项目（限政治）',
        tag: '中外合办',
      },
    ],
  },

  // 18. 中央美术学院
  cafa: {
    universityId: 'cafa',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院本科普通批投档线',
    highlightNote:
      '以下为不走艺考的普通文化课本科批专业组（建筑学、艺术史论、艺术管理等），598–610 分；造型/设计艺考类另按校考折算。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 610,
        minRank: 9714,
        includedMajors: '建筑学（普通类，限物化）',
        tag: '王牌/实验班',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 609,
        minRank: 9914,
        includedMajors: '艺术史论、艺术管理、美术学等普通文化课专业',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 601,
        minRank: 11659,
        includedMajors: '文物保护与修复、美术史论等相关历史限选专业',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 598,
        minRank: 12318,
        includedMajors: '中法艺术与设计管理学院（上海校区中外合作办学）',
        tag: '中外合办',
      },
    ],
  },

  // 19. 中央民族大学
  muc: {
    universityId: 'muc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线汇总',
    highlightNote:
      '985 高校在京门槛最亲民梯队之一：普通批 622–629 分（6251–7440 名），海南校区中外合办 604–606 分。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '历史',
        minScore: 629,
        minRank: 6251,
        includedMajors: '历史学、文物与博物馆学、民族学等王牌人文学科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 628,
        minRank: 6399,
        includedMajors: '金融学、经济学、信息管理、统计等限物理经管组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 626,
        minRank: 6740,
        includedMajors: '法学、汉语言文学、新闻传播、外语、经管类等主力不限组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 622,
        minRank: 7440,
        includedMajors: '计算机科学与技术、人工智能、电子信息、数学、生物科学等理工组',
        tag: '普通',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        minRank: 10538,
        includedMajors: '海南国际学院中外合作办学（数据科学、计算机方向）',
        tag: '中外合办',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        minRank: 10979,
        includedMajors: '海南国际学院中外合作办学（信息与计算科学等）',
        tag: '中外合办',
      },
    ],
  },

  // 20. 北京科技大学
  ustb: {
    universityId: 'ustb',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '专业组+代表分专业',
    sourceLabel: '2025 北京科技大学分专业录取表 / 北京教育考试院',
    highlightNote:
      '分专业透明度极高：材料高精尖 649、纳米理科试验班 648、卓越工科 638、人工智能 637、计算机类 635、自动化/通信 634，人文经管 626–629。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 648,
        minRank: 3461,
        includedMajors: '理科试验班（纳米/拔尖）、材料高精尖班等顶尖试验班组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 637,
        includedMajors: '人工智能、工科试验班（卓越工程人才）等高分信息/工科组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 634,
        includedMajors: '大数据管理与应用、金融工程等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 634,
        includedMajors: '计算机类、通信工程、自动化类、材料科学与工程等主力工科组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 626,
        minRank: 6740,
        includedMajors: '工商管理类、社会科学试验班、外国语言文学类等',
        tag: '普通',
      },
    ],
    majorCutoffs: [
      {
        majorName: '材料科学与工程（高精尖班）',
        subjectReq: '物+化',
        minScore: 649,
        maxScore: 649,
        note: '全校最高分王牌实验班',
      },
      {
        majorName: '理科试验班（纳米科学与工程试验班）',
        subjectReq: '物+化',
        minScore: 648,
        maxScore: 654,
      },
      {
        majorName: '理科试验班（拔尖人才计划）',
        subjectReq: '物+化',
        minScore: 643,
        maxScore: 649,
      },
      {
        majorName: '工科试验班类（卓越工程人才）',
        subjectReq: '物+化',
        minScore: 638,
        maxScore: 650,
      },
      {
        majorName: '人工智能',
        subjectReq: '物+化',
        minScore: 637,
        maxScore: 640,
      },
      {
        majorName: '计算机类（计科/信安/物联网）',
        subjectReq: '物+化',
        minScore: 635,
        maxScore: 643,
      },
      {
        majorName: '自动化类 / 通信工程 / 材料（普通班）',
        subjectReq: '物+化',
        minScore: 634,
        maxScore: 640,
      },
      {
        majorName: '工商管理类',
        subjectReq: '不限',
        minScore: 629,
      },
      {
        majorName: '社会科学试验班 / 外国语言文学类',
        subjectReq: '不限',
        minScore: 626,
        maxScore: 627,
      },
    ],
  },

  // 21. 北京化工大学
  buct: {
    universityId: 'buct',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '04 高分拔尖/热门工科组 624 分（7064 名），常规物化/不限组 615–618 分，中外合办 05 组 592 分（13650 名）。',
    groups: [
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 624,
        minRank: 7064,
        includedMajors: '宏德书院/拔尖实验班、计算机、人工智能、电子信息等高分组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 618,
        minRank: 8158,
        includedMajors: '化学工程与工艺、高分子材料、自动化、机械等核心工科组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 617,
        minRank: 8325,
        includedMajors: '法学、工商管理类、经济学类、英语等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 615,
        minRank: 8721,
        includedMajors: '化学类、生物工程、制药工程、环境工程等常规理工组',
        tag: '普通',
      },
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 592,
        minRank: 13650,
        includedMajors: '巴黎居里工程师学院 / 中外合作办学项目',
        tag: '中外合办',
      },
    ],
  },

  // 22. 中国石油大学(北京)
  cup: {
    universityId: 'cup',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线（中国石油大学·北京）',
    highlightNote:
      '中石油（北京）在京普通批 604–616 分（8526–10979 名），能源央企定向/就业性价比突出。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 616,
        minRank: 8526,
        includedMajors: '经管、财务管理、会计、英语等不限选科专业',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '政+史',
        minScore: 616,
        minRank: 8526,
        includedMajors: '思想政治教育等限政史专业',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 608,
        minRank: 10111,
        includedMajors: '信息管理、金融工程等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        minRank: 10979,
        includedMajors: '石油工程、油气储运、能源动力、计算机、人工智能、自动化等主力工科',
        tag: '王牌/实验班',
      },
    ],
  },

  // 23. 中国地质大学(北京)
  cug: {
    universityId: 'cug',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线（中国地质大学·北京）',
    highlightNote:
      '中地大（北京）海淀学院路 211：01 不限组 612 分，02 物理组 608 分，03 物化组 591 分（13897 名）即可进海淀 211。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 612,
        minRank: 9327,
        includedMajors: '法学、经济学、工商管理、宝石及材料工艺学（不限方向）等',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 608,
        minRank: 10111,
        includedMajors: '地理信息科学、土地资源管理、信息管理等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 591,
        minRank: 13897,
        includedMajors: '计算机科学与技术、数据科学、地质学、资源勘查、海洋科学、材料等',
        tag: '王牌/实验班',
      },
    ],
  },

  // 24. 中国矿业大学(北京)
  cumt: {
    universityId: 'cumt',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线（中国矿业大学·北京）',
    highlightNote:
      '中矿大（北京）海淀学院路 211：普通批 596–605 分（10753–12777 名），600 分左右冲北京 211 的热门选择。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 605,
        minRank: 10753,
        includedMajors: '法学、会计学、行政管理、英语等人文经管专业',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 598,
        minRank: 12318,
        includedMajors: '金融工程、工程管理、大数据管理等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 596,
        minRank: 12777,
        includedMajors: '计算机、人工智能、电气、自动化、安全工程、采矿与能源工程等主力工科',
        tag: '王牌/实验班',
      },
    ],
  },

  // 25. 外交学院
  cfau: {
    universityId: 'cfau',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院提前批 A 段投档线',
    highlightNote:
      '在京主要放在「本科提前批 A 段」招生（需面试/外语口试要求），4 个专业组 614–621 分（7613–8923 名），落榜不影响普通批志愿。',
    groups: [
      {
        groupCode: '03组',
        batch: '本科提前批A段',
        subjectReq: '政治/指定',
        minScore: 621,
        minRank: 7613,
        includedMajors: '外交学、国际政治等外交部直属王牌方向',
        tag: '提前批',
      },
      {
        groupCode: '01组',
        batch: '本科提前批A段',
        subjectReq: '不限',
        minScore: 619,
        minRank: 7983,
        includedMajors: '法学（国际法方向）、英语、翻译等',
        tag: '提前批',
      },
      {
        groupCode: '04组',
        batch: '本科提前批A段',
        subjectReq: '不限/外语',
        minScore: 616,
        minRank: 8526,
        includedMajors: '国际经济与贸易、金融学等涉外经贸方向',
        tag: '提前批',
      },
      {
        groupCode: '02组',
        batch: '本科提前批A段',
        subjectReq: '不限',
        minScore: 614,
        minRank: 8923,
        includedMajors: '小语种（法语、日语、西班牙语等）',
        tag: '提前批',
      },
    ],
  },

  // 26. 中国人民公安大学
  ppsuc: {
    universityId: 'ppsuc',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '专业组+代表分专业',
    sourceLabel: '2025 北京教育考试院提前批/普通批投档线',
    highlightNote:
      '提前批公安专业男女分线差距明显：男生 614–616 分起，女生 630–651 分（治安学等高分段）；普通批非公安法学 01 组 625 分。',
    groups: [
      {
        groupCode: '05组(女)',
        batch: '本科提前批A段',
        subjectReq: '物+化',
        minScore: 631,
        minRank: 5919,
        includedMajors: '提前批公安技术类（女生：网络安全与执法、安全防范工程、刑事科学技术等）',
        tag: '提前批',
      },
      {
        groupCode: '03组(女)',
        batch: '本科提前批A段',
        subjectReq: '政治',
        minScore: 630,
        minRank: 6087,
        includedMajors: '提前批公安学类（女生：公安情报学、侦查学、治安学等，部分专业高至 651 分）',
        tag: '提前批',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 625,
        minRank: 6896,
        includedMajors: '法学（普通批非公安专业，不参加公安联考，无体测政审）',
        tag: '普通',
      },
      {
        groupCode: '04组(男)',
        batch: '本科提前批A段',
        subjectReq: '物+化',
        minScore: 616,
        minRank: 8526,
        includedMajors: '提前批公安技术类（男生：网安、刑事科技、交通管理工程等，可参加公安联考）',
        tag: '提前批',
      },
      {
        groupCode: '02组(男)',
        batch: '本科提前批A段',
        subjectReq: '政治',
        minScore: 614,
        minRank: 8923,
        includedMajors: '提前批公安学类（男生：治安学、侦查学、公安管理学等，可参加公安联考）',
        tag: '提前批',
      },
    ],
    majorCutoffs: [
      {
        majorName: '治安学（提前批 · 女生）',
        subjectReq: '政治',
        minScore: 651,
        minRank: 3101,
        note: '女生公安学热门高分方向',
      },
      {
        majorName: '安全防范工程（提前批 · 女生）',
        subjectReq: '物+化',
        minScore: 631,
        minRank: 5919,
        note: '女生公安技术类底线参考',
      },
      {
        majorName: '公安情报学（提前批 · 女生）',
        subjectReq: '政治',
        minScore: 630,
        minRank: 6087,
        note: '女生公安学类底线参考',
      },
    ],
  },

  // 27. 北京体育大学
  bsu: {
    universityId: 'bsu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院本科普通批投档线',
    highlightNote:
      '以下为不走体育单招的普通文化课 211 专业组（新闻、运动康复、数据科学、经管等）：校本部 585–604 分，08 中外合办 524 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 604,
        includedMajors: '新闻学（体育新闻）、公共事业管理、旅游管理等',
        tag: '普通',
      },
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '政+史',
        minScore: 601,
        includedMajors: '马克思主义理论、体育人文社科相关方向',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 600,
        includedMajors: '英语、翻译、国际体育组织与管理等',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 595,
        includedMajors: '体育经济与管理、应用心理学等（限物理）',
        tag: '普通',
      },
      {
        groupCode: '03/05组',
        batch: '本科普通批',
        subjectReq: '物理 / 物+化',
        minScore: 589,
        includedMajors: '数据科学与大数据技术、智能体育工程、运动人体科学等',
        tag: '普通',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        includedMajors: '运动康复、康复物理治疗等特色大健康方向',
        tag: '王牌/实验班',
      },
      {
        groupCode: '08组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 524,
        includedMajors: '中外合作办学（外语单科须 ≥ 105 分）',
        tag: '中外合办',
      },
    ],
  },

  // 28. 北京电影学院
  bfa: {
    universityId: 'bfa',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院本科普通批投档线',
    highlightNote:
      '以下为不走艺考校考的普通文化课本科批专业组（电影学、文化产业管理、影视技术等），583–600 分。',
    groups: [
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 600,
        includedMajors: '影视技术、数字媒体技术等影视科技工科方向',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 595,
        includedMajors: '电影学、影视制片与文化产业管理等核心普通类',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 594,
        includedMajors: '广播电视编导/戏剧影视文学相关普通类',
        tag: '普通',
      },
      {
        groupCode: '02/05组',
        batch: '本科普通批',
        subjectReq: '不限 / 历史',
        minScore: 588,
        includedMajors: '艺术管理、电影史论等相关方向',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物理',
        minScore: 583,
        includedMajors: '限物理影视工程/声音与交互技术相关方向',
        tag: '普通',
      },
    ],
  },

  // 29. 北京中医药大学
  bucm: {
    universityId: 'bucm',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '01 组（中医学领军九年制/5+3 一体化/岐黄国医等）610 分（9714 名），02 组 602 分，03 组（护理/特定组）523 分。',
    groups: [
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '物+化 / 不限',
        minScore: 610,
        minRank: 9714,
        includedMajors: '中医学（领军人才培养计划/岐黄国医班/5+3一体化）、针灸推拿等王牌专业',
        tag: '医学',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 602,
        minRank: 11426,
        includedMajors: '中药学、药学、生物工程、大数据管理（医药）等',
        tag: '医学',
      },
      {
        groupCode: '03组',
        batch: '本科普通批',
        subjectReq: '不限/化学',
        minScore: 523,
        minRank: 31409,
        includedMajors: '护理学、公共事业管理（卫生）等亲民门槛专业组',
        tag: '医学',
      },
    ],
  },

  // 30. 北京林业大学
  bjfu: {
    universityId: 'bjfu',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '院校专业组',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '海淀学院路 211，分组极细（11 个专业组）：05 地理组最高 623 分，不限/物理/生物 610–615 分，物化农林工科可低至 588–606 分。',
    groups: [
      {
        groupCode: '05组',
        batch: '本科普通批',
        subjectReq: '地理',
        minScore: 623,
        minRank: 7249,
        includedMajors: '自然地理与资源环境、人文地理与城乡规划（限地理）',
        tag: '普通',
      },
      {
        groupCode: '02组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 615,
        minRank: 8721,
        includedMajors: '风景园林、城乡规划、法学、心理学、经管热门不限组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '03/04组',
        batch: '本科普通批',
        subjectReq: '物理 / 生物',
        minScore: 614,
        minRank: 8923,
        includedMajors: '金融学/信息管理（限物理）、生物科学/野生动物保护（限生物）',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 610,
        minRank: 9714,
        includedMajors: '英语、日语、商务英语、会计与工商管理常规组',
        tag: '普通',
      },
      {
        groupCode: '08组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 606,
        minRank: 10538,
        includedMajors: '计算机科学与技术、数据科学、数字媒体技术、自动化等主力信息工科',
        tag: '王牌/实验班',
      },
      {
        groupCode: '06/07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 604,
        minRank: 10979,
        includedMajors: '电子信息、机械设计制造、食品科学、环境工程等',
        tag: '普通',
      },
      {
        groupCode: '09/10组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 588,
        minRank: 14588,
        includedMajors: '林学、园艺、草业科学、木材科学与工程等传统林学类（588–589 分）',
        tag: '普通',
      },
      {
        groupCode: '11组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 585,
        minRank: 15321,
        includedMajors: '中外合作办学（木材科学与工程/生物技术中加合作）',
        tag: '中外合办',
      },
    ],
  },

  // 31. 北京工业大学
  bjut: {
    universityId: 'bjut',
    provinceCode: 'beijing',
    year: 2025,
    granularity: '专业组+代表分专业',
    sourceLabel: '2025 北京教育考试院投档线 / 掌上高考核对',
    highlightNote:
      '北京市属唯一 211，在京招生体量最大：计算机实验班（03/10 组）622–628 分，电子信息实验班（09 组）611 分，普通工科/不限 603–609 分，中外合办 586–598 分。',
    groups: [
      {
        groupCode: '03组 / 10组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 622,
        minRank: 7440,
        includedMajors: '计算机科学与技术（实验班）、人工智能、软件工程、樊恭烋荣誉学院等顶尖组',
        tag: '王牌/实验班',
      },
      {
        groupCode: '09组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 611,
        minRank: 9523,
        includedMajors: '电子信息工程（实验班）、微电子科学与工程、通信工程、自动化等',
        tag: '王牌/实验班',
      },
      {
        groupCode: '14组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 609,
        minRank: 9914,
        includedMajors: '数学与应用数学、信息与计算科学、机械/新能源等优质理工组',
        tag: '普通',
      },
      {
        groupCode: '01组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 607,
        minRank: 10332,
        includedMajors: '金融学、经济学、法学、会计学、工业设计等不限选科组',
        tag: '普通',
      },
      {
        groupCode: '04组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 603,
        minRank: 11195,
        includedMajors: '土木工程、建筑学、材料科学与工程、环境工程等常规工科组',
        tag: '普通',
      },
      {
        groupCode: '07组',
        batch: '本科普通批',
        subjectReq: '物+化',
        minScore: 598,
        minRank: 12318,
        includedMajors: '北京-都柏林国际学院（中外合作办学：软件工程、物联网工程、电子信息）',
        tag: '中外合办',
      },
      {
        groupCode: '06组',
        batch: '本科普通批',
        subjectReq: '不限',
        minScore: 586,
        minRank: 15084,
        includedMajors: '北京-都柏林国际学院（中外合作办学：金融学，不限选科）',
        tag: '中外合办',
      },
    ],
    majorCutoffs: [
      {
        majorName: '计算机科学与技术（实验班 · 提前批B段/10组）',
        subjectReq: '物+化',
        minScore: 622,
        maxScore: 628,
        minRank: 7440,
        note: '海淀/西城/东城等区 622–628 分区间',
      },
      {
        majorName: '电子信息工程（实验班 · 09组）',
        subjectReq: '物+化',
        minScore: 611,
        maxScore: 620,
        minRank: 9523,
        note: '在京最受欢迎的电类实验班之一',
      },
    ],
  },
};

export const BEIJING_2025_CUTOFFS: Record<string, UniversityYearCutoffRecord> = {
  ...BEIJING_2025_CUTOFFS_LOCAL,
  ...BEIJING_2025_CUTOFFS_EXTRA_1,
  ...BEIJING_2025_CUTOFFS_EXTRA_2,
};

export const BEIJING_2025_CUTOFF_LIST: UniversityYearCutoffRecord[] =
  Object.values(BEIJING_2025_CUTOFFS);

export function getUniversityYearCutoff(
  universityId: string,
  provinceCode: ProvinceCode
): UniversityYearCutoffRecord | null {
  if (provinceCode === 'beijing') {
    return BEIJING_2025_CUTOFFS[universityId] ?? null;
  }
  return null;
}

export function getUniversityCutoffsByProvince(
  universityId: string,
  provinceCode: ProvinceCode
): {
  year2026: UniversityYearCutoffRecord | null;
  year2025: UniversityYearCutoffRecord | null;
} {
  if (provinceCode === 'beijing') {
    return {
      year2026: BEIJING_2026_CUTOFFS[universityId] ?? null,
      year2025: BEIJING_2025_CUTOFFS[universityId] ?? null,
    };
  }
  return { year2026: null, year2025: null };
}
