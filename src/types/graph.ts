export type NodeType = 'university' | 'major' | 'career' | 'company';

export type SubjectChoice = '物理' | '化学' | '生物' | '历史' | '政治' | '地理';

export interface SubjectRequirement {
  code: '物+化必选' | '物理必选' | '政治必选' | '不限选科' | '物+化+生(部分)' | '历/政推荐';
  requiredSubjects: SubjectChoice[]; // Must ALL be selected to meet standard requirement
  note: string;
}

export type PostgradNeed = '本科可直接就业' | '建议读研提升' | '强烈建议/基本必读研';

export type PathTag =
  | '科技大厂'
  | '硬核制造/芯片'
  | '体制内/央国企'
  | '金融/商业'
  | '医疗/健康'
  | '科研/学术'
  | '专业执业'
  | '文创/出海';

export interface UniversityVibe {
  atmosphereTag: '极致硬核卷' | '自由通识风' | '务实就业向' | '科研象牙塔' | '松弛宜居派';
  dailyVibe: string;
  transferPolicy: string;
}

export interface UniversityDarkSide {
  warningTag: '分流/内卷高压' | '硬件/区位短板' | '学费/政策暗雷' | '学科冷热悬殊';
  brutalComplaints: string;
  hiddenTraps: string[];
  whoShouldAvoid: string;
}

export interface UniversityCareerPower {
  employerTier: string;
  alumniAdvantage: string;
}

export interface UniversityFurtherStudy {
  postgradReality: string;
  abroadReality: string;
}

export interface UniversityCampusLife {
  livingCondition: string;
  cityDividend: string;
}

export interface UniversityGaokaoStrategy {
  scoreROI: string;
  smartPickTip: string;
}

export interface UniversityPerspectives {
  vibe: UniversityVibe;
  darkSide: UniversityDarkSide;
  careerPower: UniversityCareerPower;
  furtherStudy: UniversityFurtherStudy;
  campusLife: UniversityCampusLife;
  gaokaoStrategy: UniversityGaokaoStrategy;
}

export type MatchTier = '冲' | '稳' | '保';

export type ProvinceCode =
  | 'beijing'
  | 'fujian'
  | 'shanghai'
  | 'tianjin'
  | 'zhejiang'
  | 'shandong'
  | 'hainan'
  | 'jiangsu'
  | 'guangdong'
  | 'hebei'
  | 'liaoning'
  | 'hubei'
  | 'hunan'
  | 'chongqing'
  | 'heilongjiang'
  | 'jilin'
  | 'anhui'
  | 'jiangxi'
  | 'guangxi'
  | 'guizhou'
  | 'gansu'
  | 'shanxi'
  | 'neimenggu'
  | 'henan'
  | 'sichuan'
  | 'yunnan'
  | 'shaanxi'
  | 'qinghai'
  | 'ningxia'
  | 'xinjiang'
  | 'xizang';

export type GradeStage = 'middle' | 'g1' | 'g2' | 'g3' | 'college';

export type GaokaoMode = '3+3' | '3+1+2' | '文理分科';

export type VolunteeringRule = '院校专业组' | '专业+院校' | '平行志愿(文理)';

export interface ProvincialSchoolRef {
  name: string;
  city: string;
  tier: string;
  score2025: string;
  rank2025: string;
  highlight: string;
}

export interface ProvinceComboItem {
  combo: string;
  code: string;
  coverage: string;
  pros: string;
  cons: string;
  bestFor: string;
}

export interface ProvinceChannelItem {
  tag: string;
  title: string;
  desc: string;
}

export interface ProvinceTrapItem {
  title: string;
  detail: string;
}

export interface ProvinceTimelineItem {
  stage: string;
  timing: string;
  actions: string[];
}

export interface ProvinceDeepGuide {
  heroNote: string;
  provincialSchools: ProvincialSchoolRef[];
  comboCompare: ProvinceComboItem[];
  channels: ProvinceChannelItem[];
  traps: ProvinceTrapItem[];
  timeline: ProvinceTimelineItem[];
}

export interface ScoreRankAnchor {
  score: number;
  rank: number;
}

export interface ProvinceVerifiedSchool {
  rankMin: number;
  rankMax: number;
  scoreRef: string;
  groupNote?: string;
}

export interface ProvinceProfile {
  code: ProvinceCode;
  name: string;
  shortName: string; // 如 京 / 闽 / 沪 / 粤
  gaokaoMode: GaokaoMode;
  maxScore: number;
  volunteeringRule: VolunteeringRule;
  parallelSlots: string;
  totalPhysicsCandidates: number; // 2025物理类(或3+3全科)估算人数
  specialLine: number; // 2025物理类/综合类特控线
  undergradLine: number; // 2025物理类/综合类本科线
  historySpecialLine?: number;
  historyUndergradLine?: number;
  scoreAnchors: ScoreRankAnchor[];
  localCityKeywords: string[]; // 用于匹配102家公司在当地的基地
  localHubLabel: string; // 如 在京 / 在闽 / 在沪 / 在粤
  annualSocialCapYuan: number; // 当地五险一金年缴费基数上限估算（元）
  examAuthorityName: string;
  examAuthorityUrl: string;
  deepTier: 'deep' | 'standard';
  verifiedSchools?: Record<string, ProvinceVerifiedSchool>;
  localBonusFactor: number; // 本省高校位次适度放宽系数
  keyHighlights: string[];
  traps: string[];
  deepGuide?: ProvinceDeepGuide;
}

export interface UniversityAdmissionProfile {
  nationalPctRange: string; // 全国多数省份物理类常见排位区间，如 "前0.5%–1.2%"
  beijingRankMin: number; // 北京物化组/主流高分组参考最高位次（越小越难）
  beijingRankMax: number; // 北京物化组/普通组参考最低投档位次
  beijingScoreRef: string; // 北京2024-2025物化组参考分数区间，如 "660–672分"
  beijingVerified?: boolean; // 是否基于北京教育考试院2024-2025公开投档线核验
  majorSpread: string; // 校内王牌热门专业 vs 最低投档专业常见分差，如 "约 15–25 分"
  majorSpreadNote: string; // 校内专业分差与调剂避坑提示
  beijingGroupNote: string; // 北京“院校专业组”特点与选科提示
}

export interface University {
  id: string;
  name: string;
  shortName: string;
  englishName: string;
  city: string;
  province: string;
  tiers: string[];
  category: '综合' | '理工' | '财经' | '政法' | '医药' | '师范' | '语言/传媒' | '艺术/特色';
  selectivity: string;
  postgradRate: string;
  summary: string;
  highlights: string[];
  strongMajorsNote: string;
  tags: string[];
  perspectives?: UniversityPerspectives;
  admission?: UniversityAdmissionProfile;
}

export interface ZhangXuefengReview {
  verdict: '强烈推荐' | '推荐（看门槛/匹配度）' | '谨慎（看家庭/资源）' | '慎重/避坑提示';
  quoteSummary: string;
  keyPoints: string[];
}

export interface Future2035Perspective {
  trendTag: '长期红利' | 'AI重塑升级' | '结构分化' | '周期转型';
  summary: string;
  opportunities: string;
}

export interface SeniorTruthPerspective {
  hardestCourse: string;
  highlightMoment: string;
  dailyReality: string;
}

export interface DisciplineEssencePerspective {
  oneLiner: string;
  whyHumanNeedsIt: string;
}

export interface HrTruthPerspective {
  resumeKey: string;
  advice: string;
}

export interface CrossOverCombo {
  combo: string;
  role: string;
  why: string;
}

export interface LifestyleProfile {
  interactionType: '偏技术/逻辑/物' | '偏人际/商业/沟通' | '人机/商技均衡';
  payoffCurve: '早兑现型(22岁起)' | '稳步积累型' | '大器晚成型(30岁+)';
  rhythm: string;
  fitHint: string;
}

export interface RealityCheckPerspective {
  regretRateTag: '高劝退预警' | '分化剧烈/易踩坑' | '隐性代价高' | '需理性权衡';
  brutalTruth: string;
  hiddenTraps: string[];
  whoShouldAvoid: string;
}

export interface MajorPerspectives {
  realityCheck?: RealityCheckPerspective;
  future2035: Future2035Perspective;
  seniorTruth: SeniorTruthPerspective;
  essence: DisciplineEssencePerspective;
  hrTruth: HrTruthPerspective;
  crossOver: CrossOverCombo[];
  lifestyle: LifestyleProfile;
}

export interface MajorDestinationSlice {
  label: string;
  pct: number;
  category: 'mainstream' | 'pivot' | 'niche' | 'other';
}

export interface EnrollmentTrendPoint {
  year: '2019' | '2021' | '2023' | '2025';
  count: number; // Estimated national undergraduate annual enrollment (人/年)
}

export interface MajorMarketStats {
  annualEnrollmentSummary: string;
  nationalShare: string;
  openingColleges: string;
  trendTag: '扩招明显' | '高位稳健' | '小众稳定' | '缩招调整';
  trendNote: string;
  enrollmentTrend: EnrollmentTrendPoint[];
  destinationMix: MajorDestinationSlice[];
}

export interface CareerCapital {
  transferability: 1 | 2 | 3 | 4 | 5; // 跨行业硬技能可迁移度
  credentialPower: 1 | 2 | 3 | 4 | 5; // 学历/平台/执业证背书力
  optionality: 1 | 2 | 3 | 4 | 5; // 进退宽度与抗行业波动退路
  verdictTag: '高资本跳板' | '硬核专精壁垒' | '稳健保底型' | '路径较窄需谨慎';
  capitalSummary: string; // 一句话点破攒下什么筹码、5年后路变宽还是变窄
  bestPivots: string[]; // 2-3个最现实的跨界/退路方向
}

export interface CheapTest {
  title: string; // 简短响亮的周末试水任务名
  duration: string; // 预计投入时长，如 "约 4–6 小时（1个周末）"
  cost: string; // 经济成本，如 "免费（有电脑即可）"
  actionSteps: string[]; // 2-3步适合高一生的具体低成本动作
  greenSignal: string; // 做完后说明个人匹配度(Personal Fit)高的真实体感
  redSignal: string; // 说明可能只是滤镜/不适合的劝退信号
}

export type CheapTestOutcome = 'todo' | 'fit' | 'meh' | 'avoid';

export interface CheapTestRecord {
  nodeKey: string; // 'major:cs' | 'career:ai-algo'
  outcome: CheapTestOutcome;
  reflection?: string;
  updatedAt: string;
}

export type ABZSlotKey = 'planA' | 'planB' | 'planZ';

export interface ABZSlot {
  headline: string;
  universityIds: string[];
  majorIds: string[];
  careerIds: string[];
  companyIds: string[];
  triggerNote: string; // 触发条件、核心假设与下一步验证动作
}

export interface ABZPlan {
  planA: ABZSlot;
  planB: ABZSlot;
  planZ: ABZSlot;
  updatedAt?: string;
}

export interface Major {
  id: string;
  name: string;
  code: string;
  discipline: '工学' | '理学' | '经济学' | '管理学' | '医学' | '法学' | '文学' | '教育学' | '艺术学' | '农学';
  degree: string;
  subjectReq: SubjectRequirement;
  postgradNeed: PostgradNeed;
  pathTags: PathTag[];
  summary: string;
  coreCourses: string[];
  suitableFor: string[];
  pros: string[];
  cons: string[];
  zhangXuefeng: ZhangXuefengReview;
  perspectives?: MajorPerspectives;
  marketStats?: MajorMarketStats;
  careerCapital?: CareerCapital;
  cheapTest?: CheapTest;
}

export interface SalaryPoint {
  stage: '应届(0年)' | '1-3年' | '3-5年' | '5-10年' | '10年+';
  years: number;
  low: number; // 万RMB/年 (普通/二三线/起步)
  median: number; // 万RMB/年 (主流中位)
  high: number; // 万RMB/年 (一线大厂/头部专家)
}

export interface CareerDayInLife {
  schedule: string;
  energyDrain: string;
  bestPart: string;
}

export interface CareerDarkSide {
  burnoutRisk: '极高强度' | '隐性高压' | '枯燥内耗' | '相对温和';
  brutalReality: string;
  age35Crisis: string;
  whoShouldAvoid: string;
}

export interface CareerLadder {
  path: string;
  exitOptions: string;
}

export interface CareerAiReality {
  replacedPart: string;
  irreplaceableCore: string;
}

export interface CareerEntryTruth {
  hardGate: string;
  firstJobTip: string;
}

export interface CareerLifeBalance {
  cityLock: string;
  socialReality: string;
}

export interface CareerPerspectives {
  dayInLife: CareerDayInLife;
  darkSide: CareerDarkSide;
  careerLadder: CareerLadder;
  aiReality: CareerAiReality;
  entryTruth: CareerEntryTruth;
  lifeBalance: CareerLifeBalance;
}

export interface DemandTrendPoint {
  year: '2019' | '2021' | '2023' | '2025';
  index: number; // Relative job-opening & headcount heat index (2019 = 100)
}

export interface CareerMarketStats {
  workforceSize: string;
  annualOpenings: string;
  competitionRatio: string;
  demandTrendTag: '爆发增长' | '稳健扩张' | '高位分化' | '周期收缩';
  trendNote: string;
  demandTrend: DemandTrendPoint[];
}

export interface Career {
  id: string;
  name: string;
  englishName: string;
  category:
    | '软件与AI'
    | '硬件与芯片'
    | '工程与制造'
    | '金融与商业'
    | '医疗与生命科学'
    | '法律与公共事务'
    | '内容与设计'
    | '科研与教育';
  pathTags: PathTag[];
  salaryRangeSummary: string;
  salaryCurve: SalaryPoint[];
  summary: string;
  dailyWork: string[];
  coreSkills: string[];
  workLifeBalance: 1 | 2 | 3 | 4 | 5;
  stability: 1 | 2 | 3 | 4 | 5;
  ceiling: 1 | 2 | 3 | 4 | 5;
  aiImpact: '高度受益' | '协同增效' | '部分替代/需升级' | '低影响/强壁垒';
  outlook: string;
  perspectives?: CareerPerspectives;
  marketStats?: CareerMarketStats;
  careerCapital?: CareerCapital;
  cheapTest?: CheapTest;
}

export interface CompanyProfile {
  foundedAndScale: string; // 成立时间与规模量级
  chinaHubs: string; // 中国/北京办公与研发基地分布
  workRhythm: string; // 真实工作节奏与WLB实况
  campusBar: string; // 校招学历与核心门槛
  realPros: string[]; // 真实吸引力
  realCons: string[]; // 真实槽点与避坑提示
}

export interface Company {
  id: string;
  name: string;
  englishName: string;
  country: string;
  hq: string;
  region: '中国大陆' | '北美' | '欧洲' | '日韩及亚太';
  sector:
    | '全球科技巨头'
    | '中国互联网与AI'
    | '半导体与硬科技'
    | '新能源与高端制造'
    | '央国企与基础设施'
    | '金融与咨询'
    | '生物医药与顶级医疗'
    | '消费与文创游戏';
  companyType: '跨国巨头' | '国内大厂' | '央国企/公益机构' | '顶尖专业机构';
  summary: string;
  products: string[];
  hiringPreference: string;
  cultureTag: string;
  profile?: CompanyProfile;
}

export interface UniversityMajorEdge {
  universityId: string;
  majorId: string;
  isFlagship?: boolean;
}

export type EdgeStrength = '主流直通' | '常见转行' | '小众跨界';

export type PathScope = 'mainstream' | 'standard' | 'all';

export interface MajorCareerEdge {
  majorId: string;
  careerId: string;
  strength: EdgeStrength;
  note?: string;
}

export interface CareerCompanyEdge {
  careerId: string;
  companyId: string;
  isCoreRole?: boolean;
}

export interface SelectedNode {
  type: NodeType;
  id: string;
}

export interface UserNote {
  nodeKey: string; // `${type}:${id}`
  note: string;
  updatedAt: string;
}

export type SignalSentiment = '风险/收缩警示' | '红利/扩张信号' | '规则/结构剧变';

export interface TrendSignal {
  id: string;
  date: string; // YYYY-MM (chronological sorting key)
  title: string;
  sentiment: SignalSentiment;
  factSummary: string; // Objective fact & debunking of clickbait exaggeration
  takeawayForGrade10: string; // Practical planning takeaway for a Grade 10 student
  source: string; // E.g. "教育部官网" / "达特茅斯学院公告" / "家长自采剪报"
  sourceUrl?: string;
  majorIds: string[];
  careerIds: string[];
  universityIds?: string[];
  companyIds?: string[];
  isCustom?: boolean; // True when clipped by parent/student in browser
}
