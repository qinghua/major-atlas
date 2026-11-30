import {
  Company,
  MatchTier,
  ProvinceCode,
  ProvinceProfile,
  ScoreRankAnchor,
  University,
} from '../types/graph';
import {
  BEIJING_2025_TOTAL_CANDIDATES,
  BEIJING_LINES,
  BEIJING_SCORE_ANCHORS,
} from './beijingGaokaoData';
import {
  FUJIAN_2025_LINES,
  FUJIAN_2025_PHYSICS_ANCHORS,
  FUJIAN_VERIFIED_SCHOOLS,
} from './fujianGaokaoData';
import {
  TIER1_VERIFIED_ANCHORS,
  TIER1_VERIFIED_SCHOOLS,
} from './provinceVerifiedTier1';
import { PROVINCE_DEEP_GUIDES_MAP } from './provinceDeepGuides';

/**
 * 根据某省物理类/综合类考生体量与特控线/本科线，生成标准化的 750分制一分一段估算锚点
 */
function buildStandard750Anchors(
  totalCandidates: number,
  specialLine: number,
  undergradLine: number,
  topScore = 695
): ScoreRankAnchor[] {
  const scale = totalCandidates / 200000;
  const specialRank = Math.round(totalCandidates * 0.28);
  const undergradRank = Math.round(totalCandidates * 0.62);
  const midHigh = Math.round((topScore + specialLine) / 2);
  const anchors: ScoreRankAnchor[] = [
    { score: topScore, rank: Math.max(20, Math.round(45 * scale)) },
    { score: topScore - 15, rank: Math.max(80, Math.round(220 * scale)) },
    { score: topScore - 30, rank: Math.max(250, Math.round(850 * scale)) },
    { score: topScore - 45, rank: Math.max(600, Math.round(2200 * scale)) },
    { score: topScore - 60, rank: Math.max(1200, Math.round(4600 * scale)) },
    { score: midHigh, rank: Math.max(3000, Math.round(11500 * scale)) },
    { score: Math.round((midHigh + specialLine) / 2), rank: Math.round((specialRank + 11500 * scale) / 2) },
    { score: specialLine, rank: specialRank },
    { score: Math.round((specialLine + undergradLine) / 2), rank: Math.round((specialRank + undergradRank) / 2) },
    { score: undergradLine, rank: undergradRank },
  ];
  // Deduplicate and ensure strictly descending score & strictly ascending rank
  const cleaned: ScoreRankAnchor[] = [];
  for (const a of anchors) {
    const prev = cleaned[cleaned.length - 1];
    if (!prev || (a.score < prev.score && a.rank > prev.rank)) {
      cleaned.push(a);
    }
  }
  return cleaned;
}

const PROVINCE_PROFILES_RAW: ProvinceProfile[] = [
  // === 深度精校双核心：北京 & 福建 ===
  {
    code: 'beijing',
    name: '北京',
    shortName: '京',
    gaokaoMode: '3+3',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '30 个院校专业组',
    totalPhysicsCandidates: BEIJING_2025_TOTAL_CANDIDATES,
    specialLine: BEIJING_LINES.year2025.specialLine,
    undergradLine: BEIJING_LINES.year2025.undergradLine,
    scoreAnchors: BEIJING_SCORE_ANCHORS.map((a) => ({
      score: a.score,
      rank: a.rank2025,
    })),
    localCityKeywords: ['北京'],
    localHubLabel: '在京',
    annualSocialCapYuan: 423400,
    examAuthorityName: '北京教育考试院',
    examAuthorityUrl: 'https://www.bjeea.cn/',
    deepTier: 'deep',
    localBonusFactor: 1.0,
    keyHighlights: [
      '3+3 不分文理统一排位，特控线 519 / 本科线 430（2025实考约6.54万），985/211 录取率全国领先',
      '独有双培/外培计划、英语听说机考 50 分（高三两次机会）及丰厚在京 985/211 招生指标',
    ],
    traps: [
      '清北华五及外省顶尖985高分专业组与冷门组校内分差常达 15–30 分',
      '3+3 模式下物理+化学几乎绑定全部理工/医学专业，切忌盲目弃化',
    ],
  },
  {
    code: 'fujian',
    name: '福建',
    shortName: '闽',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '40 个院校专业组',
    totalPhysicsCandidates: FUJIAN_2025_LINES.physics.total,
    specialLine: FUJIAN_2025_LINES.physics.specialLine,
    undergradLine: FUJIAN_2025_LINES.physics.undergradLine,
    historySpecialLine: FUJIAN_2025_LINES.history.specialLine,
    historyUndergradLine: FUJIAN_2025_LINES.history.undergradLine,
    scoreAnchors: FUJIAN_2025_PHYSICS_ANCHORS,
    localCityKeywords: ['厦门', '福州', '宁德', '泉州', '福建'],
    localHubLabel: '在闽',
    annualSocialCapYuan: 265000,
    examAuthorityName: '福建省教育考试院',
    examAuthorityUrl: 'https://www.eeafj.cn/',
    deepTier: 'deep',
    verifiedSchools: FUJIAN_VERIFIED_SCHOOLS,
    localBonusFactor: 1.25,
    keyHighlights: [
      '2025 物理组特控线 520 / 本科线 441（约19.2万人），本科批多达 40 个「院校专业组」平行志愿可拉满梯度',
      '省内坐拥厦大(985)+福大(211)及宁德时代、安踏、瑞芯微等龙头，且高铁直通长三角与大湾区',
    ],
    traps: [
      '再选2科实行 30–100 等级赋分，物理组高分扎堆“物+化+生”需警惕赋分内卷',
      '注意区分厦大本部 vs 马来西亚分校、福大常规组 vs 中外/闽台合作组的学费与发证差异',
    ],
  },

  // === 3+3 热门省市 ===
  {
    code: 'shanghai',
    name: '上海',
    shortName: '沪',
    gaokaoMode: '3+3',
    maxScore: 660,
    volunteeringRule: '院校专业组',
    parallelSlots: '24 个院校专业组',
    totalPhysicsCandidates: 58000,
    specialLine: 505,
    undergradLine: 402,
    scoreAnchors: [
      { score: 615, rank: 80 },
      { score: 600, rank: 450 },
      { score: 585, rank: 1350 },
      { score: 570, rank: 2800 },
      { score: 550, rank: 5600 },
      { score: 530, rank: 9800 },
      { score: 505, rank: 16500 },
      { score: 460, rank: 28000 },
      { score: 402, rank: 40500 },
    ],
    localCityKeywords: ['上海'],
    localHubLabel: '在沪',
    annualSocialCapYuan: 443000,
    examAuthorityName: '上海市教育考试院',
    examAuthorityUrl: 'https://www.shmeea.edu.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.35,
    keyHighlights: [
      '全国唯一 660 分制（语数外各150 + 3门等级考各70），综合评价录取（复交同华东师等11校）占比极高',
      '春考 + 秋考双机会，外语一年两考，本地拥有复旦/上交/同济/华东师及全国最密集跨国巨头研发中心',
    ],
    traps: [
      '660 分制下每 1 分位次密度极高，高分段 3–5 分就能拉开一个学校档次',
      '别漏掉综合评价批次报名——在沪考复交同济等名校，综评是最重要加分通道',
    ],
  },
  {
    code: 'zhejiang',
    name: '浙江',
    shortName: '浙',
    gaokaoMode: '3+3',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '80 个「专业+院校」',
    totalPhysicsCandidates: 390000,
    specialLine: 592,
    undergradLine: 490,
    scoreAnchors: buildStandard750Anchors(390000, 592, 490, 702),
    localCityKeywords: ['杭州', '宁波', '浙江'],
    localHubLabel: '在浙',
    annualSocialCapYuan: 298000,
    examAuthorityName: '浙江省教育考试院',
    examAuthorityUrl: 'https://www.zjzs.net/',
    deepTier: 'standard',
    localBonusFactor: 1.3,
    keyHighlights: [
      '实行「专业+院校」80 个平行志愿，完全没有“服从调剂被分到冷门专业”的风险！',
      '“三位一体”综合评价极其成熟（浙大及省内外几十所强校），杭州具备顶尖 AI、互联网与硬科技就业生态',
    ],
    traps: [
      '7 选 3（含技术科）且赋分竞争激烈，选考物理+化学仍为冲刺理工名校铁律',
      '80 个志愿须精准拉开梯度，纯冲热门专业可能导致整体高分低就或滑档',
    ],
  },
  {
    code: 'tianjin',
    name: '天津',
    shortName: '津',
    gaokaoMode: '3+3',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '50 个院校专业组',
    totalPhysicsCandidates: 72000,
    specialLine: 562,
    undergradLine: 476,
    scoreAnchors: buildStandard750Anchors(72000, 562, 476, 700),
    localCityKeywords: ['天津', '北京'],
    localHubLabel: '在津京',
    annualSocialCapYuan: 290000,
    examAuthorityName: '天津市教育招生考试院',
    examAuthorityUrl: 'https://www.zhaokao.net/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '985/211 录取率位居全国前列，坐拥南开、天大两所顶尖 985 且与北京构成 30 分钟高铁就业圈',
      '本科批 50 个院校专业组平行志愿，梯度操作空间极宽裕',
    ],
    traps: [
      '高分段试卷区分度相对平稳，赋分细微波动容易导致同分密集',
      '志愿表虽有 50 个，仍要逐组核查“物+化”绑定和组内冷门专业',
    ],
  },
  {
    code: 'shandong',
    name: '山东',
    shortName: '鲁',
    gaokaoMode: '3+3',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '96 个「专业+院校」',
    totalPhysicsCandidates: 670000,
    specialLine: 521,
    undergradLine: 441,
    scoreAnchors: buildStandard750Anchors(670000, 521, 441, 695),
    localCityKeywords: ['青岛', '济南', '烟台', '山东'],
    localHubLabel: '在鲁',
    annualSocialCapYuan: 265000,
    examAuthorityName: '山东省教育招生考试院',
    examAuthorityUrl: 'https://www.sdzk.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '96 个「专业+院校」平行志愿全国最多，零专业调剂风险，能精准把“好专业”锁死',
      '综合评价招生（山大、海大、哈工大威海、浙大等）是高分段极具价值的降分跳板',
    ],
    traps: [
      '考生基数超大，中分段一分压千人，务必以“全省位次”而非分数为唯一基准',
      '切忌只挑热门专业不看学校层次，导致 96 个志愿全部过高或过保守',
    ],
  },
  {
    code: 'hainan',
    name: '海南',
    shortName: '琼',
    gaokaoMode: '3+3',
    maxScore: 900,
    volunteeringRule: '院校专业组',
    parallelSlots: '24 个院校专业组',
    totalPhysicsCandidates: 74000,
    specialLine: 568,
    undergradLine: 480,
    scoreAnchors: [
      { score: 840, rank: 80 },
      { score: 800, rank: 350 },
      { score: 760, rank: 1100 },
      { score: 720, rank: 2800 },
      { score: 680, rank: 6200 },
      { score: 640, rank: 11500 },
      { score: 600, rank: 18500 },
      { score: 568, rank: 24500 },
      { score: 480, rank: 46000 },
    ],
    localCityKeywords: ['海口', '三亚', '海南'],
    localHubLabel: '在琼',
    annualSocialCapYuan: 250000,
    examAuthorityName: '海南省考试局',
    examAuthorityUrl: 'https://ea.hainan.gov.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '全国唯一实行 900 分标准分转换制度（依据排位正态转换），直接看位次最直观',
      '海南大学 211 与自贸港政策带来本地稳健保底与跨境贸易机会',
    ],
    traps: [
      '切勿把海南 900 分标准分直接与外省 750 分原始分对比，必须严格看省内位次',
    ],
  },

  // === 3+1+2 核心大省 ===
  {
    code: 'guangdong',
    name: '广东',
    shortName: '粤',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 460000,
    specialLine: 534,
    undergradLine: 436,
    historySpecialLine: 557,
    historyUndergradLine: 464,
    scoreAnchors: buildStandard750Anchors(460000, 534, 436, 692),
    localCityKeywords: ['深圳', '广州', '珠海', '湛江', '东莞', '广东'],
    localHubLabel: '在粤',
    annualSocialCapYuan: 405000,
    examAuthorityName: '广东省教育考试院',
    examAuthorityUrl: 'https://eea.gd.gov.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.3,
    keyHighlights: [
      '本科批 45 个院校专业组平行志愿；广深拥有华为、腾讯、比亚迪、大疆、迈瑞等全国最猛硬科技与大厂就业池',
      '拥有中山、华南理工、哈工深、南科大、港中深等超强本地梯队，631 综合评价非常值得冲',
    ],
    traps: [
      '省内名校及珠三角高校分普遍虚高，出省看中西部/东北 985 往往有极大分数性价比',
      '物理+化学绑定理工/医学，专业组内仍有调剂风险须逐个排查',
    ],
  },
  {
    code: 'jiangsu',
    name: '江苏',
    shortName: '苏',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '40 个院校专业组',
    totalPhysicsCandidates: 310000,
    specialLine: 519,
    undergradLine: 463,
    historySpecialLine: 537,
    historyUndergradLine: 482,
    scoreAnchors: buildStandard750Anchors(310000, 519, 463, 690),
    localCityKeywords: ['南京', '苏州', '无锡', '江苏'],
    localHubLabel: '在苏',
    annualSocialCapYuan: 310000,
    examAuthorityName: '江苏省教育考试院',
    examAuthorityUrl: 'https://www.jseea.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.3,
    keyHighlights: [
      '省内坐拥 11 所 211（南大/东南/南航/南理/苏大/河海等），高教密度与苏南半导体/生物医药产业均居全国前列',
      '40 个院校专业组平行志愿 + 省内综合评价覆盖广泛，中分段选择极丰富',
    ],
    traps: [
      '江苏高分段竞争激烈，省内热门 211 计算机/电子分常超外省中游 985',
      '务必区分南大苏州校区、东南不同专业组及中外合作收费差异',
    ],
  },
  {
    code: 'hubei',
    name: '湖北',
    shortName: '鄂',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 249800,
    specialLine: 516,
    undergradLine: 426,
    historySpecialLine: 536,
    historyUndergradLine: 442,
    scoreAnchors: buildStandard750Anchors(330000, 516, 426, 692),
    localCityKeywords: ['武汉', '湖北'],
    localHubLabel: '在鄂',
    annualSocialCapYuan: 255000,
    examAuthorityName: '湖北省教育考试院',
    examAuthorityUrl: 'https://www.hbea.edu.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '武汉坐拥武大、华科及 5 所部属 211（武理/地大/华师/中南财/华农），光谷光电芯片与车谷汽车产业链完备',
      '本科批 45 个院校专业组志愿，省内高校对本省招生计划极其丰厚',
    ],
    traps: [
      '武大华科在省内专业组划分较细，要分清临床医学、新工科与普通组分数线',
    ],
  },
  {
    code: 'sichuan',
    name: '四川',
    shortName: '川',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 420000,
    specialLine: 518,
    undergradLine: 438,
    historySpecialLine: 533,
    historyUndergradLine: 467,
    scoreAnchors: buildStandard750Anchors(420000, 518, 438, 692),
    localCityKeywords: ['成都', '四川'],
    localHubLabel: '在川',
    annualSocialCapYuan: 265000,
    examAuthorityName: '四川省教育考试院',
    examAuthorityUrl: 'https://www.sceea.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '2025 首届新高考落地（3+1+2 + 45 个院校专业组），成都拥有川大、电子科大、西南交大/财大及航空/游戏/软件大基地',
      '成都生活成本与科技岗位性价比极高，是西部最强人才磁场',
    ],
    traps: [
      '新高考首年历史参考需换算“等效位次”，切忌直接套用老高考文理分科裸分',
    ],
  },
  {
    code: 'henan',
    name: '河南',
    shortName: '豫',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '48 个院校专业组',
    totalPhysicsCandidates: 620000,
    specialLine: 535,
    undergradLine: 427,
    historySpecialLine: 552,
    historyUndergradLine: 471,
    scoreAnchors: buildStandard750Anchors(620000, 535, 427, 695),
    localCityKeywords: ['郑州', '河南'],
    localHubLabel: '在豫',
    annualSocialCapYuan: 230000,
    examAuthorityName: '河南省教育考试院',
    examAuthorityUrl: 'https://www.haeea.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '2025 首届 3+1+2 新高考落地，本科批设 48 个院校专业组平行志愿，大幅降低滑档风险',
      '高分段务必重点关注国家/地方专项计划、强基计划以及高性价比的行业王牌 211（电气/交通/军工/医科）',
    ],
    traps: [
      '全国考生规模最大省份，位次竞争极烈，切忌盲目冲名校冷门组而被调剂',
    ],
  },
  {
    code: 'hunan',
    name: '湖南',
    shortName: '湘',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 320200,
    specialLine: 476,
    undergradLine: 405,
    historySpecialLine: 503,
    historyUndergradLine: 446,
    scoreAnchors: buildStandard750Anchors(320200, 476, 405, 690),
    localCityKeywords: ['长沙', '湖南'],
    localHubLabel: '在湘',
    annualSocialCapYuan: 245000,
    examAuthorityName: '湖南省教育考试院',
    examAuthorityUrl: 'https://jyt.hunan.gov.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '长沙坐拥国防科大、中南大学、湖南大学三所 985，且智能制造/工程机械/消费文创生态极具性价比',
    ],
    traps: [
      '省内中南/湖大热度极高，出省看理工行业强校往往能上更高专业层次',
    ],
  },
  {
    code: 'hebei',
    name: '河北',
    shortName: '冀',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '96 个「专业+院校」',
    totalPhysicsCandidates: 365000,
    specialLine: 499,
    undergradLine: 459,
    historySpecialLine: 527,
    historyUndergradLine: 477,
    scoreAnchors: buildStandard750Anchors(365000, 499, 459, 690),
    localCityKeywords: ['北京', '天津', '石家庄', '保定', '河北'],
    localHubLabel: '在京津冀',
    annualSocialCapYuan: 240000,
    examAuthorityName: '河北省教育考试院',
    examAuthorityUrl: 'https://www.hebeea.edu.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.15,
    keyHighlights: [
      '96 个「专业+院校」平行志愿零调剂风险！可精准按“专业优先”把好专业一个个排满',
      '华北电力大学(保定)等高性价比行业强校及京津冀就业辐射优势明显',
    ],
    traps: [
      '考生基数大且高分内卷，一定要善用 96 个志愿做好从冲到保的完整阶梯',
    ],
  },
  {
    code: 'liaoning',
    name: '辽宁',
    shortName: '辽',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '112 个「专业+院校」',
    totalPhysicsCandidates: 150000,
    specialLine: 515,
    undergradLine: 367,
    historySpecialLine: 522,
    historyUndergradLine: 437,
    scoreAnchors: buildStandard750Anchors(150000, 515, 367, 690),
    localCityKeywords: ['大连', '沈阳', '辽宁'],
    localHubLabel: '在辽',
    annualSocialCapYuan: 245000,
    examAuthorityName: '辽宁招生考试之窗',
    examAuthorityUrl: 'https://www.lnzsks.com/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '多达 112 个「专业+院校」平行志愿，无调剂烦恼；省内大工、东北大学、大连海事等工科底蕴极深',
    ],
    traps: [
      '物理类本科线相对较低但头部 985 竞争依然紧凑，切忌只看压线分',
    ],
  },
  {
    code: 'chongqing',
    name: '重庆',
    shortName: '渝',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '96 个「专业+院校」',
    totalPhysicsCandidates: 170000,
    specialLine: 498,
    undergradLine: 425,
    historySpecialLine: 515,
    historyUndergradLine: 438,
    scoreAnchors: buildStandard750Anchors(170000, 498, 425, 690),
    localCityKeywords: ['重庆', '成都'],
    localHubLabel: '在成渝',
    annualSocialCapYuan: 255000,
    examAuthorityName: '重庆市教育考试院',
    examAuthorityUrl: 'https://www.cqksy.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '96 个「专业+院校」零调剂，重大、西南大学、西南政法在省内招生规模可观，成渝新能源车与电子产业活跃',
    ],
    traps: [
      '物理组报考专业+院校时，需逐条确认是否要求再选化学',
    ],
  },
  {
    code: 'anhui',
    name: '安徽',
    shortName: '皖',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 320800,
    specialLine: 514,
    undergradLine: 461,
    historySpecialLine: 515,
    historyUndergradLine: 477,
    scoreAnchors: buildStandard750Anchors(320800, 514, 461, 692),
    localCityKeywords: ['合肥', '安徽'],
    localHubLabel: '在皖',
    annualSocialCapYuan: 255000,
    examAuthorityName: '安徽省教育招生考试院',
    examAuthorityUrl: 'https://www.ahzsks.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '合肥科创产业（新能源车、半导体、量子科技）爆发力全国罕见，中科大、合工大、安大本地就业承接力强',
    ],
    traps: [
      '考生人数多且分数线偏紧，务必拉足 45 个专业组梯度防滑档',
    ],
  },
  {
    code: 'shaanxi',
    name: '陕西',
    shortName: '陕',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 210000,
    specialLine: 473,
    undergradLine: 394,
    historySpecialLine: 497,
    historyUndergradLine: 414,
    scoreAnchors: buildStandard750Anchors(210000, 473, 394, 688),
    localCityKeywords: ['西安', '陕西'],
    localHubLabel: '在陕',
    annualSocialCapYuan: 255000,
    examAuthorityName: '陕西省教育考试院',
    examAuthorityUrl: 'https://www.sneea.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.3,
    keyHighlights: [
      '西安坐拥西交、西工大、西电等超强硬核军工/芯片/软件名校群，2025 首届新高考落地',
    ],
    traps: [
      '新高考首年参考往年数据时务必按全省位次折算，不可照搬旧文理裸分',
    ],
  },
  {
    code: 'jiangxi',
    name: '江西',
    shortName: '赣',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 340000,
    specialLine: 505,
    undergradLine: 429,
    historySpecialLine: 539,
    historyUndergradLine: 486,
    scoreAnchors: buildStandard750Anchors(340000, 505, 429, 690),
    localCityKeywords: ['南昌', '江西'],
    localHubLabel: '在赣',
    annualSocialCapYuan: 230000,
    examAuthorityName: '江西省教育考试院',
    examAuthorityUrl: 'https://www.jxeea.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '45 个院校专业组，毗邻长三角与珠三角，重点关注外省高性价比工科 211 与双一流行业强校',
    ],
    traps: [
      '省内 985 稀缺，高分段需尽早建立跨省志愿视野并盯紧专业组调剂风险',
    ],
  },
  {
    code: 'heilongjiang',
    name: '黑龙江',
    shortName: '黑',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '40 个院校专业组',
    totalPhysicsCandidates: 130000,
    specialLine: 472,
    undergradLine: 360,
    historySpecialLine: 480,
    historyUndergradLine: 405,
    scoreAnchors: buildStandard750Anchors(130000, 472, 360, 686),
    localCityKeywords: ['哈尔滨', '黑龙江'],
    localHubLabel: '在黑',
    annualSocialCapYuan: 230000,
    examAuthorityName: '黑龙江省招生考试信息港',
    examAuthorityUrl: 'https://www.lzk.hl.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.3,
    keyHighlights: [
      '哈工大、哈工程对本省招生名额极其慷慨，国防/航天/船海/工科录取性价比全国顶尖',
    ],
    traps: [
      '本科线较低但头部专业组竞争仍紧，选专业优先盯紧硬核工科与就业城市去向',
    ],
  },
  {
    code: 'jilin',
    name: '吉林',
    shortName: '吉',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '40 个院校专业组',
    totalPhysicsCandidates: 95000,
    specialLine: 479,
    undergradLine: 340,
    historySpecialLine: 493,
    historyUndergradLine: 384,
    scoreAnchors: buildStandard750Anchors(95000, 479, 340, 686),
    localCityKeywords: ['长春', '吉林'],
    localHubLabel: '在吉',
    annualSocialCapYuan: 235000,
    examAuthorityName: '吉林省教育考试院',
    examAuthorityUrl: 'https://www.jleea.com.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.3,
    keyHighlights: [
      '吉林大学与东北师范大学本省招生体量庞大，985/211 录取率处于全国较优梯队',
    ],
    traps: [
      '吉大校内专业极多、冷热分差大，填报专业组时务必剔除不接受的冷门专业',
    ],
  },
  {
    code: 'shanxi',
    name: '山西',
    shortName: '晋',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 210000,
    specialLine: 507,
    undergradLine: 419,
    historySpecialLine: 534,
    historyUndergradLine: 443,
    scoreAnchors: buildStandard750Anchors(210000, 507, 419, 688),
    localCityKeywords: ['太原', '山西', '北京'],
    localHubLabel: '在晋京',
    annualSocialCapYuan: 235000,
    examAuthorityName: '山西招生考试网',
    examAuthorityUrl: 'https://www.sxkszx.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '2025 首届新高考落地（3+1+2 + 45 专业组），邻近京津就业圈，能源/电气/工科强校实用性高',
    ],
    traps: [
      '新高考首年切忌套用老一本线裸分，应严格用全省位次对应',
    ],
  },
  {
    code: 'guangxi',
    name: '广西',
    shortName: '桂',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '40 个院校专业组',
    totalPhysicsCandidates: 280000,
    specialLine: 495,
    undergradLine: 370,
    historySpecialLine: 518,
    historyUndergradLine: 402,
    scoreAnchors: buildStandard750Anchors(280000, 495, 370, 685),
    localCityKeywords: ['南宁', '广西', '深圳', '广州'],
    localHubLabel: '在桂粤',
    annualSocialCapYuan: 230000,
    examAuthorityName: '广西招生考试院',
    examAuthorityUrl: 'https://www.gxeea.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '40 个院校专业组平行志愿，高铁直通大湾区，工科与跨境东盟商贸就业出路清晰',
    ],
    traps: [
      '高分段跨省择校时要重点核查沿海热门校的选科与专业组内调剂项',
    ],
  },
  {
    code: 'guizhou',
    name: '贵州',
    shortName: '贵',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '96 个「专业+院校」',
    totalPhysicsCandidates: 230000,
    specialLine: 483,
    undergradLine: 387,
    historySpecialLine: 517,
    historyUndergradLine: 458,
    scoreAnchors: buildStandard750Anchors(230000, 483, 387, 684),
    localCityKeywords: ['贵阳', '贵州', '成都'],
    localHubLabel: '在贵',
    annualSocialCapYuan: 240000,
    examAuthorityName: '贵州省招生考试院',
    examAuthorityUrl: 'https://zsksy.guizhou.gov.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '96 个「专业+院校」平行志愿零调剂，适合用精准专业定位换高就业质量',
    ],
    traps: [
      '注意善用国家/地方专项计划，很多外省 985/211 专项分数远低于普通批',
    ],
  },
  {
    code: 'yunnan',
    name: '云南',
    shortName: '云',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '40 个「专业+院校」',
    totalPhysicsCandidates: 230000,
    specialLine: 495,
    undergradLine: 430,
    historySpecialLine: 535,
    historyUndergradLine: 465,
    scoreAnchors: buildStandard750Anchors(230000, 495, 430, 688),
    localCityKeywords: ['昆明', '云南'],
    localHubLabel: '在云',
    annualSocialCapYuan: 240000,
    examAuthorityName: '云南省招考频道',
    examAuthorityUrl: 'https://www.ynzs.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '2025 首届新高考落地且采用「专业+院校」平行志愿，不调剂更利于锁死好专业',
    ],
    traps: [
      '新高考首年切记按全省位次而非历史裸分来定冲稳保',
    ],
  },
  {
    code: 'gansu',
    name: '甘肃',
    shortName: '甘',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 140000,
    specialLine: 475,
    undergradLine: 374,
    historySpecialLine: 492,
    historyUndergradLine: 412,
    scoreAnchors: buildStandard750Anchors(140000, 475, 374, 684),
    localCityKeywords: ['兰州', '甘肃', '西安'],
    localHubLabel: '在甘',
    annualSocialCapYuan: 225000,
    examAuthorityName: '甘肃省教育考试院',
    examAuthorityUrl: 'https://www.ganseea.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.25,
    keyHighlights: [
      '兰州大学 985 学术底蕴深厚，叠加专项计划让中上游理科生冲击名校的机会突出',
    ],
    traps: [
      '关注志愿专业组内的调剂范围，尽量多看长三角/西安/成渝产业强校',
    ],
  },
  {
    code: 'neimenggu',
    name: '内蒙古',
    shortName: '蒙',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 120000,
    specialLine: 487,
    undergradLine: 375,
    historySpecialLine: 518,
    historyUndergradLine: 418,
    scoreAnchors: buildStandard750Anchors(120000, 487, 375, 685),
    localCityKeywords: ['呼和浩特', '内蒙古', '北京'],
    localHubLabel: '在蒙京',
    annualSocialCapYuan: 240000,
    examAuthorityName: '内蒙古招生考试信息网',
    examAuthorityUrl: 'https://www.nm.zsks.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '2025 首届新高考改用 45 个平行志愿（告别旧动态排名网报），填报体验更平稳清晰',
    ],
    traps: [
      '首年实行 3+1+2 平行志愿，重点对比近三年等效位次并拉足保底梯度',
    ],
  },
  {
    code: 'qinghai',
    name: '青海',
    shortName: '青',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '专业+院校',
    parallelSlots: '96 个「专业+院校」',
    totalPhysicsCandidates: 36000,
    specialLine: 420,
    undergradLine: 350,
    historySpecialLine: 448,
    historyUndergradLine: 405,
    scoreAnchors: buildStandard750Anchors(36000, 420, 350, 665),
    localCityKeywords: ['西宁', '青海'],
    localHubLabel: '在青',
    annualSocialCapYuan: 245000,
    examAuthorityName: '青海省教育考试网',
    examAuthorityUrl: 'https://www.qhjyks.com/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '考生基数小、2025 启用「专业+院校」无调剂填报，985/211 相对录取机会友好',
    ],
    traps: [
      '位次基数较小，冲稳保切忌只看往年最低分偶发“大小年”',
    ],
  },
  {
    code: 'ningxia',
    name: '宁夏',
    shortName: '宁',
    gaokaoMode: '3+1+2',
    maxScore: 750,
    volunteeringRule: '院校专业组',
    parallelSlots: '45 个院校专业组',
    totalPhysicsCandidates: 48000,
    specialLine: 441,
    undergradLine: 372,
    historySpecialLine: 472,
    historyUndergradLine: 404,
    scoreAnchors: buildStandard750Anchors(48000, 441, 372, 675),
    localCityKeywords: ['银川', '宁夏', '西安'],
    localHubLabel: '在宁',
    annualSocialCapYuan: 245000,
    examAuthorityName: '宁夏教育考试院',
    examAuthorityUrl: 'https://www.nxjyks.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '考生基数适中，重点善用国家专项与东中部产业城市 211/行业强校',
    ],
    traps: [
      '首年实行 3+1+2 院校专业组，务必按位次换算并留意组内调剂',
    ],
  },
  {
    code: 'xinjiang',
    name: '新疆',
    shortName: '新',
    gaokaoMode: '文理分科',
    maxScore: 750,
    volunteeringRule: '平行志愿(文理)',
    parallelSlots: '平行志愿(本科一批/二批)',
    totalPhysicsCandidates: 130000,
    specialLine: 421,
    undergradLine: 280,
    historySpecialLine: 425,
    historyUndergradLine: 310,
    scoreAnchors: buildStandard750Anchors(130000, 421, 280, 675),
    localCityKeywords: ['乌鲁木齐', '新疆'],
    localHubLabel: '在新',
    annualSocialCapYuan: 255000,
    examAuthorityName: '新疆招生网',
    examAuthorityUrl: 'https://www.xjzk.gov.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '单列/南疆/专项等政策通道丰富，能源与基建央企就业承接稳定',
    ],
    traps: [
      '严格区分普通类与各类专项/单列计划位次，切勿混用分数线',
    ],
  },
  {
    code: 'xizang',
    name: '西藏',
    shortName: '藏',
    gaokaoMode: '文理分科',
    maxScore: 750,
    volunteeringRule: '平行志愿(文理)',
    parallelSlots: '平行志愿(分A/B类划线)',
    totalPhysicsCandidates: 20000,
    specialLine: 400,
    undergradLine: 305,
    historySpecialLine: 420,
    historyUndergradLine: 345,
    scoreAnchors: buildStandard750Anchors(20000, 400, 305, 650),
    localCityKeywords: ['拉萨', '西藏', '成都'],
    localHubLabel: '在藏',
    annualSocialCapYuan: 290000,
    examAuthorityName: '西藏自治区教育考试院',
    examAuthorityUrl: 'https://zsks.edu.xizang.gov.cn/',
    deepTier: 'standard',
    localBonusFactor: 1.2,
    keyHighlights: [
      '考生基数小且国家专项扶持力度大，按位次定位冲刺名校机会高',
    ],
    traps: [
      '务必区分汉族/少数民族及专项计划对应位次线，以考试院公布为准',
    ],
  },
];

export const PROVINCE_PROFILES: ProvinceProfile[] = PROVINCE_PROFILES_RAW.map(
  (p) => ({
    ...p,
    deepTier: 'deep' as const,
    scoreAnchors: TIER1_VERIFIED_ANCHORS[p.code] ?? p.scoreAnchors,
    verifiedSchools: p.verifiedSchools ?? TIER1_VERIFIED_SCHOOLS[p.code],
    deepGuide: p.deepGuide ?? PROVINCE_DEEP_GUIDES_MAP[p.code],
  })
);

export const PROVINCE_MAP: Record<ProvinceCode, ProvinceProfile> =
  PROVINCE_PROFILES.reduce((acc, p) => {
    acc[p.code] = p;
    return acc;
  }, {} as Record<ProvinceCode, ProvinceProfile>);

export const POPULAR_PROVINCE_CODES: ProvinceCode[] = [
  'beijing',
  'fujian',
  'shanghai',
  'zhejiang',
  'jiangsu',
  'guangdong',
  'shandong',
  'sichuan',
  'hubei',
  'henan',
];

export function isValidProvinceCode(val: string | null): val is ProvinceCode {
  return Boolean(val && val in PROVINCE_MAP);
}

/**
 * 根据省份和分数（物理类/3+3综合类）分段线性插值估算本省位次
 */
export function estimateProvinceRankFromScore(
  provCode: ProvinceCode,
  score: number
): number {
  const prov = PROVINCE_MAP[provCode];
  const anchors = prov.scoreAnchors;
  const maxS = anchors[0].score;
  const minS = anchors[anchors.length - 1].score;
  const clamped = Math.max(minS, Math.min(prov.maxScore, score));

  if (clamped >= maxS) {
    const step = Math.max(1, Math.round(anchors[0].rank / 12));
    return Math.max(5, Math.round(anchors[0].rank - (clamped - maxS) * step));
  }
  for (let i = 0; i < anchors.length - 1; i++) {
    const hi = anchors[i];
    const lo = anchors[i + 1];
    if (clamped <= hi.score && clamped >= lo.score) {
      const ratio = (hi.score - clamped) / Math.max(1, hi.score - lo.score);
      return Math.round(hi.rank + ratio * (lo.rank - hi.rank));
    }
  }
  return anchors[anchors.length - 1].rank;
}

/**
 * 反向插值：根据本省位次估算对应的分数
 */
export function estimateProvinceScoreFromRank(
  provCode: ProvinceCode,
  rank: number
): number {
  const prov = PROVINCE_MAP[provCode];
  const anchors = prov.scoreAnchors;
  if (rank <= anchors[0].rank) return anchors[0].score;
  const last = anchors[anchors.length - 1];
  if (rank >= last.rank) return last.score;

  for (let i = 0; i < anchors.length - 1; i++) {
    const hi = anchors[i];
    const lo = anchors[i + 1];
    if (rank >= hi.rank && rank <= lo.rank) {
      const ratio = (rank - hi.rank) / Math.max(1, lo.rank - hi.rank);
      return Math.round(hi.score - ratio * (hi.score - lo.score));
    }
  }
  return last.score;
}

export function formatProvincePct(provCode: ProvinceCode, rank: number): string {
  const prov = PROVINCE_MAP[provCode];
  const pct = (rank / prov.totalPhysicsCandidates) * 100;
  if (pct < 1) return `前 ${pct.toFixed(2)}%`;
  return `前 ${Math.min(99.9, pct).toFixed(1)}%`;
}

/**
 * 解析 nationalPctRange（如 "前 0.5%–1.2%" 或 "前 0.08%"）得到 [minPct, maxPct] (0-100)
 */
function parseNationalPctRange(rangeStr: string): [number, number] {
  const nums = rangeStr.match(/\d+(\.\d+)?/g)?.map(Number) ?? [];
  if (nums.length >= 2) {
    return [nums[0], Math.max(nums[0] + 0.1, nums[1])];
  }
  if (nums.length === 1) {
    return [Math.max(0.02, nums[0] * 0.5), nums[0]];
  }
  return [2, 8];
}

export interface ResolvedProvinceAdmission {
  rankMin: number;
  rankMax: number;
  scoreRef: string;
  verified: boolean;
  verifiedLabel: string;
  groupNote: string;
}

/**
 * 获取任意一所高校在指定省份的录取参考（北京/福建优先使用核验实测表，其余省份用全国排位模型+本省红利换算）
 */
export function getUniversityProvinceAdmission(
  uni: University,
  provCode: ProvinceCode
): ResolvedProvinceAdmission | null {
  const adm = uni.admission;
  if (!adm) return null;
  const prov = PROVINCE_MAP[provCode];

  if (provCode === 'beijing') {
    return {
      rankMin: adm.beijingRankMin,
      rankMax: adm.beijingRankMax,
      scoreRef: adm.beijingScoreRef,
      verified: Boolean(adm.beijingVerified),
      verifiedLabel: adm.beijingVerified ? '北京24-25线核验' : '北京梯队估算参考',
      groupNote: adm.beijingGroupNote,
    };
  }

  const verifiedEntry = prov.verifiedSchools?.[uni.id];
  if (verifiedEntry) {
    return {
      rankMin: verifiedEntry.rankMin,
      rankMax: verifiedEntry.rankMax,
      scoreRef: verifiedEntry.scoreRef,
      verified: true,
      verifiedLabel: `${prov.name}2025线核验`,
      groupNote:
        verifiedEntry.groupNote ??
        `${prov.name}实行${prov.gaokaoMode}（${prov.volunteeringRule}），核心理工专业组普遍要求物理+化学必选。`,
    };
  }

  // Universal percentile-based estimation for all 31 provinces
  const [minPct, maxPct] = parseNationalPctRange(adm.nationalPctRange);
  const isLocalUni = uni.province === prov.name;
  const mult = isLocalUni ? prov.localBonusFactor : 1.0;

  const rankMin = Math.max(
    1,
    Math.round((prov.totalPhysicsCandidates * minPct) / 100)
  );
  const rankMax = Math.max(
    rankMin + 20,
    Math.round(((prov.totalPhysicsCandidates * maxPct) / 100) * mult)
  );

  const scoreHi = estimateProvinceScoreFromRank(provCode, rankMin);
  const scoreLo = estimateProvinceScoreFromRank(provCode, rankMax);
  const scoreRef =
    scoreHi === scoreLo ? `约 ${scoreHi} 分` : `约 ${scoreLo}–${scoreHi} 分`;

  return {
    rankMin,
    rankMax,
    scoreRef,
    verified: false,
    verifiedLabel: `${prov.name}2025省控线+排位校准`,
    groupNote: isLocalUni
      ? `本省高校（${prov.name}招生计划通常更充裕），按${prov.volunteeringRule}投档，具体以${prov.examAuthorityName}当年计划为准。`
      : `${prov.name}实行${prov.gaokaoMode}（${prov.volunteeringRule}），具体招生专业组及选科要求请点击下方阳光高考/省考试院核验。`,
  };
}

/**
 * 通用 31 省「冲 / 稳 / 保」分层引擎
 */
export function classifyProvinceMatchTier(
  studentRank: number,
  uni: University,
  provCode: ProvinceCode
): MatchTier | null {
  const res = getUniversityProvinceAdmission(uni, provCode);
  if (!res) return null;
  const prov = PROVINCE_MAP[provCode];
  const minR = res.rankMin;
  const maxR = res.rankMax;

  const extraMargin = Math.round(prov.totalPhysicsCandidates * 0.018);

  if (studentRank > maxR) {
    const reachLimit = Math.max(maxR * 1.42, maxR + extraMargin);
    if (studentRank <= reachLimit) return '冲';
    return null;
  }

  if (studentRank >= minR) {
    const span = Math.max(1, maxR - minR);
    const pos = (studentRank - minR) / span;
    return pos > 0.72 ? '冲' : '稳';
  }

  const safeLimit = Math.max(minR * 0.16, minR - extraMargin * 4);
  if (studentRank >= safeLimit) return '保';
  return '保';
}

/**
 * 判断某公司是否在当前省份有总部/研发/业务基地
 */
export function companyHasLocalHub(
  company: Company,
  provCode: ProvinceCode
): boolean {
  const prov = PROVINCE_MAP[provCode];
  const text = `${company.hq} ${company.profile?.chinaHubs ?? ''}`;
  return prov.localCityKeywords.some((kw) => text.includes(kw));
}
