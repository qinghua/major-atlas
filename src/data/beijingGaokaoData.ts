import { MatchTier, University } from '../types/graph';

// 2024–2025 北京市高考一分一段核心锚点（来源：北京教育考试院 bjeea.cn 公开数据）
// 北京实行“3+3”不分文理统一排位，满分750分；2025年实考约6.54万人，特控线519分，本科线430分
export interface BeijingScoreAnchor {
  score: number;
  rank2025: number; // 2025累计位次
  rank2024: number; // 2024累计位次
  pct2025: string; // 约占全市参考人数百分比
}

export const BEIJING_2026_TOTAL_CANDIDATES = 71200;
export const BEIJING_2025_TOTAL_CANDIDATES = 65400;
export const BEIJING_LINES = {
  year2026: { total: 71200, specialLine: 521, undergradLine: 429 },
  year2025: { total: 65400, specialLine: 519, undergradLine: 430 },
  year2024: { total: 55900, specialLine: 523, undergradLine: 434 },
};

export const BEIJING_SCORE_ANCHORS: BeijingScoreAnchor[] = [
  { score: 700, rank2025: 90, rank2024: 110, pct2025: '前 0.14%' },
  { score: 690, rank2025: 270, rank2024: 320, pct2025: '前 0.41%' },
  { score: 685, rank2025: 461, rank2024: 510, pct2025: '前 0.70%' },
  { score: 680, rank2025: 685, rank2024: 764, pct2025: '前 1.05%' },
  { score: 670, rank2025: 1328, rank2024: 1420, pct2025: '前 2.03%' },
  { score: 660, rank2025: 2153, rank2024: 2223, pct2025: '前 3.29%' },
  { score: 650, rank2025: 3203, rank2024: 3176, pct2025: '前 4.90%' },
  { score: 640, rank2025: 4517, rank2024: 4365, pct2025: '前 6.91%' },
  { score: 630, rank2025: 6050, rank2024: 5800, pct2025: '前 9.25%' },
  { score: 620, rank2025: 7804, rank2024: 7342, pct2025: '前 11.9%' },
  { score: 610, rank2025: 9750, rank2024: 9050, pct2025: '前 14.9%' },
  { score: 600, rank2025: 11883, rank2024: 10787, pct2025: '前 18.2%' },
  { score: 580, rank2025: 14596, rank2024: 14025, pct2025: '前 22.3%' },
  { score: 565, rank2025: 19200, rank2024: 17400, pct2025: '前 29.4%' },
  { score: 550, rank2025: 24089, rank2024: 20990, pct2025: '前 36.8%' },
  { score: 519, rank2025: 33500, rank2024: 28500, pct2025: '前 51.2% (特控线)' },
  { score: 480, rank2025: 43500, rank2024: 37000, pct2025: '前 66.5%' },
  { score: 430, rank2025: 53900, rank2024: 44900, pct2025: '前 82.4% (本科线)' },
];

/**
 * Piecewise linear interpolation of estimated Beijing 2025 rank from a 750-scale score.
 */
export function estimateBeijingRankFromScore(score: number): number {
  const clamped = Math.max(430, Math.min(710, score));
  if (clamped >= BEIJING_SCORE_ANCHORS[0].score) {
    return Math.max(10, Math.round(90 - (clamped - 700) * 8));
  }
  for (let i = 0; i < BEIJING_SCORE_ANCHORS.length - 1; i++) {
    const hi = BEIJING_SCORE_ANCHORS[i];
    const lo = BEIJING_SCORE_ANCHORS[i + 1];
    if (clamped <= hi.score && clamped >= lo.score) {
      const ratio = (hi.score - clamped) / (hi.score - lo.score);
      return Math.round(hi.rank2025 + ratio * (lo.rank2025 - hi.rank2025));
    }
  }
  return BEIJING_SCORE_ANCHORS[BEIJING_SCORE_ANCHORS.length - 1].rank2025;
}

export function formatBeijingPct(rank: number): string {
  const pct = (rank / BEIJING_2025_TOTAL_CANDIDATES) * 100;
  if (pct < 1) return `前 ${pct.toFixed(2)}%`;
  return `前 ${pct.toFixed(1)}%`;
}

/**
 * Classify a university as 冲 / 稳 / 保 relative to a Beijing student's estimated city rank.
 * Returns null if far out of reach (too high) or way below typical target band.
 */
export function classifyBeijingMatchTier(
  studentRank: number,
  uni: University
): MatchTier | null {
  const adm = uni.admission;
  if (!adm) return null;

  // Center of university's Beijing rank band
  const minR = adm.beijingRankMin;
  const maxR = adm.beijingRankMax;

  // Reach ("冲"): studentRank is slightly worse than school's lowest rank (up to ~40% or +1200 ranks)
  // OR right at the edge of its hardest/top groups
  if (studentRank > maxR) {
    const gapRatio = studentRank / Math.max(maxR, 1);
    const gapAbs = studentRank - maxR;
    if (gapRatio <= 1.42 || gapAbs <= 1500) {
      return '冲';
    }
    return null;
  }

  // Match ("稳"): studentRank falls comfortably inside [minR * 0.85, maxR]
  if (studentRank >= minR * 0.82 && studentRank <= maxR) {
    // If very close to maxR (within 15% of maxR), slightly ambitious but still 稳/冲; keep 稳 for clarity
    return '稳';
  }

  // Safety ("保"): studentRank is clearly better than minR (down to a reasonable safety band)
  if (studentRank < minR * 0.82) {
    const safetyRatio = minR / Math.max(studentRank, 1);
    if (safetyRatio <= 3.2 || minR - studentRank <= 6500) {
      return '保';
    }
    return null;
  }

  return null;
}

export function getOfficialScoreLookupUrl(universityName: string): string {
  return `https://gaokao.chsi.com.cn/sch/search--ss-on,searchType-1,option-qg,start-0.dhtml?keyword=${encodeURIComponent(
    universityName
  )}`;
}

export const BEIJING_SCORE_PRESETS = [
  { label: '688分 (前320 · 清北冲刺)', score: 688 },
  { label: '672分 (前1200 · 华五/C9)', score: 672 },
  { label: '660分 (前2150 · 北航/北理/北邮)', score: 660 },
  { label: '645分 (前3800 · 985/北交/西电)', score: 645 },
  { label: '625分 (前6900 · 华电/农大/强211)', score: 625 },
  { label: '600分 (前1.18万 · 北工大/首医/211)', score: 600 },
  { label: '575分 (前1.6万 · 优质一本/双一流)', score: 575 },
];

export interface BeijingComboGuide {
  combo: string;
  tag: string;
  coverage: string;
  beijingReality: string;
  pros: string[];
  cons: string[];
  bestFor: string;
}

export const BEIJING_SCIENCE_COMBOS: BeijingComboGuide[] = [
  {
    combo: '物理 + 化学 + 生物',
    tag: '最稳全能王 · 96%+专业覆盖',
    coverage: '约 96.5% 专业可选（几乎覆盖所有理工+全部医学）',
    beijingReality:
      '北京海淀、西城传统理科强校学霸最密集的组合！生物在北京实行21档等级赋分，因选考人群整体素质高，想赋到94–100分容错率偏低，但基础题规范、极少出现大翻车。',
    pros: [
      '彻底打通“物+化”全部新工科、半导体、AI，同时保留全部临床/口腔/协和/首医医学大门',
      '三科逻辑体系连贯，实验与理科思维高度相通，高一高二复习节奏最顺',
      '强基计划、顶尖理科试验班和多数985物化组适配度满分',
    ],
    cons: [
      '北京高分段学霸扎堆，生物想拿97/100顶尖赋分非常考验细节记忆与规范表述',
      '相对耗时中等偏高，不擅长精细背诵实验术语的孩子生物容易卡在85–91分',
    ],
    bestFor:
      '数理化扎实、未来方向在AI/芯片/硬科技/生物医药/临床医学之间尚未完全定死的北京理科生（最稳妥默认首选）。',
  },
  {
    combo: '物理 + 化学 + 地理',
    tag: '北京性价比黑马 · 省时间好提分',
    coverage: '约 95% 专业可选（几乎全部工科+理学+经管）',
    beijingReality:
      '北京理科生极受欢迎的“减负组合”！地理融合自然规律（大气/地质/水文，偏理科思维）与人文区位，选考基数大且中等生比例高，理科思维好的孩子在北京往往更容易通过地理赋出高分。',
    pros: [
      '完美满足新高考“物+化必选”，计算机、芯片、电气、航空、金融工程等核心专业全部畅通',
      '相比生物和政治，日常背诵与刷题总耗时更少，能省出大把时间主攻数学与物理压轴题',
      '北京高考地理题注重图表逻辑与材料分析，非常适合思维灵活的北京孩子',
    ],
    cons: [
      '极少数医学/基础生物专业明确要求“物+化+生”三科（但临床医学大多数院校现在仅要求物+化）',
      '地理主观题评分带有一定语言组织门槛，不能纯靠死算',
    ],
    bestFor:
      '明确不打算搞纯生物科研、想把主要精力投入语数外和物理化学、追求高赋分性价比的北京理科生。',
  },
  {
    combo: '物理 + 化学 + 政治',
    tag: '体制/警校/军校/考研全通杀',
    coverage: '约 98%+ 专业可选（全国覆盖面最广组合）',
    beijingReality:
      '极少数文理双修尖子生和有志于公安大学/国防科大/选调生家庭的战略组合。因为同时握有“物+化”和“政治”，连公安学、马克思主义、外交外事与全部硬核工科全部解锁！',
    pros: [
      '专业覆盖率接近天花板（理工+公安/军校+法学政治全开）',
      '北京政治选考中大量纯文科生参与赋分，逻辑清晰的理科生若背熟模板反而有机会逆袭高分',
      '大学考研政治提前打底，对日后考公选调也有长期帮助',
    ],
    cons: [
      '思维切换成本最大（一边刷电磁学、一边背哲学与时政大题），极其消耗高三记忆精力',
      '如果孩子本身极度反感背诵和写主观论述题，高三极易心态崩溃',
    ],
    bestFor:
      '有明确目标考人民公安大学/外交学院/军校，或记忆力极好、文理兼优的北京理科生。',
  },
];

export const BEIJING_SPECIAL_CHANNELS = [
  {
    title: '北京“双培计划”与“外培计划”（京籍独有隐藏大招！）',
    badge: '市属分读央属名校',
    summary:
      '北京市教委出资！通过提前批B段考入北工大、首师大、首医、北建大、北信科等北京市属高校，但前3年直接被送到清华、北大、北航、北理、北邮、中财等在京央属985/211脱产联合培养（外培则送往海外名校访学2年）！',
    tip: '招生名额按“区”分配（海淀/西城/朝阳/东城/丰台等各有指标），高三务必紧盯所在区的双培名额与往年投档分——经常能用比直考低20–40分的成绩享受到顶级央属名校师资与实验室！',
  },
  {
    title: '强基计划（清北/北航/北理/人大/北师大等39所985）',
    badge: '高分段降分/多一次机会',
    summary:
      '聚焦数学、物理、化学、生物、力学、信息与计算科学等基础学科，按“85%高考成绩 + 15%校测面试”综合录取（高三4月报名、高考后校测）。',
    tip: '对北京660–690分段理科生意义极大：相当于在普通批前多拿一张清北/华五/航理入场券！注意锁档规则（录取后不再参加后续批次）和本科不能随意转去金融/计算机，需提前看清各校“本研转段”是否允许衔接AI/集成电路等国家战略工科！',
  },
  {
    title: '北京高三英语听说机考（50分 · 高一高二就能提前赢！）',
    badge: '一年两考取最高分',
    summary:
      '北京高考英语150分里，有整整50分是“听说机考”，安排在高三12月和次年3月考两次，取最高分计入高考总分！',
    tip: '这是北京理科生最容易拉开差距也最不该丢分的“白送阵地”！如果高三12月第一次就能考到48–50分满分，高三下学期就能彻底卸下包袱，省出海量时间冲数学物理和化学！高一现在每天坚持15分钟精听跟读复述极其划算。',
  },
  {
    title: '高校综合评价 / 少年班 / 拔尖创新班',
    badge: '多元升学通道',
    summary:
      '包括国科大（综合评价）、南科大（631综合评价）、上科大、港中深、北外以及中科大少创班、西安交大少年班、清华丘成桐数学领军/物理攀登等。',
    tip: '像南科大、国科大、上科大都在北京有综合评价招生（高考占60%，校测占30%，高中学业占10%），特别适合平时思维活跃、数理竞赛或科创有亮点、但语文/作文偶尔发挥不稳的北京理科娃！',
  },
];

export const BEIJING_GROUP_TRAPS = [
  {
    title: '坑点 1：把“院校最低分”当成“进王牌专业的分数”',
    desc: '北京实行“院校专业组”平行志愿。同一所大学往往拆出 3–8 个组：比如某985中外合办组或农林/材料组只要 635 分，但它的“物化计算机/电子核心组”却要 660+ 分，校内分差高达 20–40 分！',
  },
  {
    title: '坑点 2：没看清组内“混装专业”，高分被调剂到冷门坑专业',
    desc: '北京每个专业组里可填 6 个专业 + 是否服从调剂。如果一个物化组里同时混装了“计算机、软件、土木、环境、材料”，一旦擦线进组且勾选服从调剂，极可能滑到最冷门专业！尽量优先选“纯净专业组”或转专业极宽松的高校（如中科大、上交、复旦等）。',
  },
  {
    title: '坑点 3：忽略 2024 年起的“物化捆绑”铁律',
    desc: '2024年起，绝大多数985/211理工农医核心专业组都已强制要求“物理+化学必选”。只选物理不选化学，在北京志愿填报时几乎无缘计算机、电子、电气、微电子、机械、临床医学等主力专业组！',
  },
  {
    title: '坑点 4：只看绝对分数不看全市位次（一分一段）',
    desc: '北京每年试题难易不同，600分在2024年是全市 10,787 名，在2025年是 11,883 名；本科线也从 434 分微调到 430 分。高一高二看区统考（海淀/西城/朝阳/东城）时，一定要把区排位换算成全市大致位次来对标学校！',
  },
];

export const BEIJING_36M_TIMELINE = [
  {
    stage: '高一（当前 · 筑基与选科定型）',
    focus: '锁定“物+化+生/地/政” + 英语听说起步 + 学科兴趣摸底',
    actions: [
      '用本图谱和孩子一起聊清3–5个感兴趣的职业与专业大类，确认“物理+化学”底盘，根据平时赋分倾向敲定第3科（生/地/政）',
      '数学与物理绝不留知识漏洞——北京高考理科高分区分度几乎全在数学和物理压轴题',
      '高一暑假可低成本接触一次信息学/数理竞赛或科创项目，探测孩子是否适合走强基/综评路线',
    ],
  },
  {
    stage: '高二（分化与合格考清空）',
    focus: '一次过关合格考 + 确定是否冲强基/综评/双培',
    actions: [
      '确保非选考科目的学业水平合格性考试一次全过，绝不拖到高三分散精力',
      '结合海淀/西城/朝阳等区期末区排位，初步划出孩子的“冲/稳/保”目标院校池（10–15所）',
      '关注南科大/上科大/国科大综评及高校夏令营信息；持续打磨英语听说机考（目标48+）',
    ],
  },
  {
    stage: '高三（实战定位与精准填报）',
    focus: '12月首考拿下英语听说 + 一模二模定全市位次 + 院校专业组精细排阵',
    actions: [
      '12月第一次英语听说机考力争冲刺48–50分满分，彻底解放下学期复习精力',
      '3–4月关注强基计划、综合评价、港校与双培/外培简章并按需报名',
      '4–5月用本区一模/二模区排名精准换算北京市位次，逐一核对《北京市普通高等学校招生专业目录》各专业组选科、学费与往年最低位次',
    ],
  },
];
