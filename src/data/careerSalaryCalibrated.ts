import { SalaryPoint } from '../types/graph';

export interface CalibratedSalaryEntry {
  salaryRangeSummary: string;
  salaryCurve: SalaryPoint[];
}

const makeCurve = (
  s0: [number, number, number],
  s1: [number, number, number],
  s2: [number, number, number],
  s3: [number, number, number],
  s4: [number, number, number]
): SalaryPoint[] => [
  { stage: '应届(0年)', years: 0, low: s0[0], median: s0[1], high: s0[2] },
  { stage: '1-3年', years: 2, low: s1[0], median: s1[1], high: s1[2] },
  { stage: '3-5年', years: 4, low: s2[0], median: s2[1], high: s2[2] },
  { stage: '5-10年', years: 7, low: s3[0], median: s3[1], high: s3[2] },
  { stage: '10年+', years: 12, low: s4[0], median: s4[1], high: s4[2] },
];

/**
 * 全部 68 个职业 2025–2026 去泡沫务实税前年薪校准表（万元/年）
 * 口径：
 * - low  = 普通中小企/二三线常规起步（25分位附近）
 * - median = 北京/一线及新一线主流企业中位数（50分位，剔除巅峰期泡沫）
 * - high = 头部前 5%–10% 大厂/顶级机构资深骨干或专家（绝非普通平均）
 */
export const CAREER_SALARY_CALIBRATED: Record<string, CalibratedSalaryEntry> = {
  // === 软件与AI ===
  swe: {
    salaryRangeSummary: '税前 12万–55万/年（头部前10%可达85万+）',
    salaryCurve: makeCurve([9, 15, 28], [13, 21, 36], [17, 28, 48], [22, 38, 68], [26, 46, 90]),
  },
  'ai-algo': {
    salaryRangeSummary: '税前 20万–85万/年（顶校硕博头部130万+）',
    salaryCurve: makeCurve([16, 26, 45], [22, 36, 62], [28, 48, 85], [38, 65, 115], [48, 82, 160]),
  },
  'frontend-client': {
    salaryRangeSummary: '税前 9万–40万/年（普通岗明显承压）',
    salaryCurve: makeCurve([8, 12, 22], [11, 17, 29], [14, 23, 38], [18, 30, 52], [21, 35, 65]),
  },
  'cybersec-eng': {
    salaryRangeSummary: '税前 11万–48万/年（实战攻防专家更高）',
    salaryCurve: makeCurve([9, 14, 24], [12, 19, 32], [16, 26, 44], [21, 35, 62], [26, 44, 80]),
  },
  'data-scientist': {
    salaryRangeSummary: '税前 10万–45万/年（初级取数岗偏卷）',
    salaryCurve: makeCurve([8, 13, 24], [11, 18, 32], [15, 25, 42], [20, 34, 58], [24, 42, 75]),
  },
  'product-manager': {
    salaryRangeSummary: '税前 11万–52万/年（AI产品溢价高）',
    salaryCurve: makeCurve([9, 14, 25], [12, 20, 34], [16, 27, 46], [22, 38, 68], [28, 48, 95]),
  },
  'game-dev': {
    salaryRangeSummary: '税前 10万–52万/年（高度看项目奖金）',
    salaryCurve: makeCurve([8, 14, 26], [12, 20, 35], [16, 27, 48], [21, 38, 70], [26, 46, 95]),
  },
  'cloud-infra': {
    salaryRangeSummary: '税前 15万–65万/年（AI算力Infra稀缺）',
    salaryCurve: makeCurve([12, 19, 32], [16, 26, 44], [22, 35, 60], [28, 48, 85], [35, 60, 115]),
  },
  'gis-rs-eng': {
    salaryRangeSummary: '税前 9万–36万/年（空天算法/高精图偏高）',
    salaryCurve: makeCurve([7, 11, 19], [10, 15, 25], [13, 20, 33], [17, 27, 45], [20, 32, 55]),
  },
  'tech-founder': {
    salaryRangeSummary: '两极分化：0–10万生存期 / 成功者无上限',
    salaryCurve: makeCurve([4, 8, 20], [6, 14, 40], [8, 22, 75], [10, 35, 130], [12, 45, 220]),
  },

  // === 硬件与芯片 ===
  'ic-design': {
    salaryRangeSummary: '税前 16万–68万/年（较巅峰期回归理性）',
    salaryCurve: makeCurve([14, 22, 34], [18, 28, 44], [24, 38, 60], [32, 52, 85], [40, 64, 115]),
  },
  'embedded-eng': {
    salaryRangeSummary: '税前 10万–44万/年（抗周期越老越稳）',
    salaryCurve: makeCurve([9, 14, 23], [12, 19, 31], [16, 25, 40], [21, 34, 55], [25, 42, 72]),
  },
  'hardware-eng': {
    salaryRangeSummary: '税前 10万–42万/年（高速射频/电源高薪）',
    salaryCurve: makeCurve([8, 13, 22], [11, 18, 29], [15, 24, 38], [20, 32, 52], [24, 40, 68]),
  },
  'robotics-ad-eng': {
    salaryRangeSummary: '税前 18万–72万/年（智驾与具身核心岗）',
    salaryCurve: makeCurve([15, 24, 38], [20, 32, 52], [26, 44, 70], [34, 58, 95], [42, 72, 130]),
  },
  'optical-eng': {
    salaryRangeSummary: '税前 12万–48万/年（光模块/激光雷达景气）',
    salaryCurve: makeCurve([10, 15, 25], [13, 21, 33], [17, 28, 45], [22, 38, 62], [28, 46, 80]),
  },
  'semiconductor-process': {
    salaryRangeSummary: '税前 11万–42万/年（晶圆厂稳定但辛苦）',
    salaryCurve: makeCurve([9, 14, 22], [12, 18, 29], [15, 24, 38], [20, 32, 52], [25, 40, 68]),
  },
  'iot-eng': {
    salaryRangeSummary: '税前 10万–40万/年（出海硬件/车联网稳健）',
    salaryCurve: makeCurve([8, 13, 21], [11, 17, 28], [15, 23, 37], [19, 31, 50], [23, 38, 64]),
  },
  'eda-industrial-sw': {
    salaryRangeSummary: '税前 16万–65万/年（高壁垒无年龄焦虑）',
    salaryCurve: makeCurve([14, 21, 34], [18, 28, 45], [24, 38, 60], [32, 50, 82], [40, 64, 110]),
  },

  // === 工程与制造 ===
  'power-grid-eng': {
    salaryRangeSummary: '税前 10万–32万/年（含稳定福利公积金）',
    salaryCurve: makeCurve([8, 12, 20], [11, 16, 25], [14, 20, 30], [17, 25, 38], [20, 30, 48]),
  },
  'mech-struct-eng': {
    salaryRangeSummary: '税前 9万–36万/年（消费电子/机器人更高）',
    salaryCurve: makeCurve([7, 11, 19], [10, 15, 25], [13, 20, 33], [17, 27, 45], [21, 34, 58]),
  },
  'ev-battery-eng': {
    salaryRangeSummary: '税前 11万–44万/年（龙头车企/电池稳健）',
    salaryCurve: makeCurve([9, 14, 23], [12, 19, 31], [16, 26, 42], [21, 35, 58], [26, 43, 75]),
  },
  'aerospace-eng': {
    salaryRangeSummary: '税前 11万–38万/年（院所稳健+商业航天增量）',
    salaryCurve: makeCurve([9, 14, 22], [12, 18, 28], [15, 23, 36], [19, 30, 48], [23, 37, 62]),
  },
  'chem-process-eng': {
    salaryRangeSummary: '税前 9万–35万/年（大型央企/外企研发偏稳）',
    salaryCurve: makeCurve([7, 11, 18], [10, 15, 24], [13, 20, 32], [17, 26, 43], [21, 33, 55]),
  },
  'civil-arch-eng': {
    salaryRangeSummary: '税前 7万–26万/年（周期下行明显缩水）',
    salaryCurve: makeCurve([6, 9, 14], [8, 11, 18], [10, 15, 24], [13, 20, 33], [16, 24, 42]),
  },
  'supply-chain-mgr': {
    salaryRangeSummary: '税前 10万–42万/年（出海大厂供应链吃香）',
    salaryCurve: makeCurve([8, 12, 20], [11, 17, 28], [15, 23, 38], [20, 32, 54], [25, 42, 72]),
  },
  'nuclear-eng': {
    salaryRangeSummary: '税前 12万–38万/年（中核/中广核福利稳）',
    salaryCurve: makeCurve([10, 15, 22], [13, 19, 28], [16, 24, 36], [20, 31, 46], [24, 38, 60]),
  },
  'renewable-eng': {
    salaryRangeSummary: '税前 10万–38万/年（储能与海外项目更佳）',
    salaryCurve: makeCurve([8, 12, 20], [11, 17, 27], [14, 22, 36], [19, 30, 48], [23, 37, 62]),
  },
  'marine-career': {
    salaryRangeSummary: '税前 10万–35万/年（十年造船周期回暖）',
    salaryCurve: makeCurve([8, 12, 19], [11, 16, 25], [14, 21, 33], [18, 28, 44], [22, 34, 56]),
  },
  'hydraulic-env-eng': {
    salaryRangeSummary: '税前 8万–30万/年（水利央企与大厂EHS较稳）',
    salaryCurve: makeCurve([7, 10, 16], [9, 13, 21], [12, 18, 28], [15, 23, 37], [18, 28, 46]),
  },
  'food-rd': {
    salaryRangeSummary: '税前 8万–30万/年（消费品大厂温和稳定）',
    salaryCurve: makeCurve([7, 10, 16], [9, 13, 21], [12, 17, 28], [15, 23, 38], [18, 29, 48]),
  },
  'aviation-transport': {
    salaryRangeSummary: '税前 10万–34万/年（空管/民航/低空调度）',
    salaryCurve: makeCurve([8, 12, 19], [11, 16, 25], [14, 21, 33], [18, 27, 42], [22, 33, 54]),
  },
  'geology-resource': {
    salaryRangeSummary: '税前 10万–36万/年（含野外/海外项目津贴）',
    salaryCurve: makeCurve([8, 13, 20], [11, 17, 26], [14, 22, 35], [18, 29, 46], [22, 35, 58]),
  },

  // === 金融与商业 ===
  'ib-pe-vc': {
    salaryRangeSummary: '税前 18万–75万/年（降薪缩编后大幅降温）',
    salaryCurve: makeCurve([14, 22, 38], [19, 30, 52], [25, 42, 72], [34, 58, 105], [42, 75, 150]),
  },
  quant: {
    salaryRangeSummary: '税前 30万–120万+/年（全国仅数千人精英池）',
    salaryCurve: makeCurve([22, 34, 60], [30, 48, 85], [40, 65, 115], [55, 90, 165], [70, 120, 240]),
  },
  'mgmt-consulting': {
    salaryRangeSummary: '税前 15万–60万/年（外资咨询缩编理性化）',
    salaryCurve: makeCurve([12, 18, 32], [16, 25, 44], [22, 35, 60], [30, 48, 85], [38, 62, 115]),
  },
  'cpa-finance': {
    salaryRangeSummary: '税前 8万–38万/年（普通会计低、持CPA总监高）',
    salaryCurve: makeCurve([6, 10, 16], [9, 14, 22], [12, 19, 32], [16, 28, 48], [20, 38, 70]),
  },
  'bank-fintech': {
    salaryRangeSummary: '税前 12万–38万/年（总行/科技部稳，网点低）',
    salaryCurve: makeCurve([9, 14, 22], [12, 18, 28], [15, 23, 36], [19, 30, 48], [23, 37, 62]),
  },
  'brand-growth': {
    salaryRangeSummary: '税前 8万–36万/年（头部操盘手与普通岗分化大）',
    salaryCurve: makeCurve([6, 10, 17], [9, 14, 24], [12, 20, 35], [16, 28, 50], [20, 36, 68]),
  },
  'climate-esg': {
    salaryRangeSummary: '税前 11万–40万/年（出海碳合规新兴赛道）',
    salaryCurve: makeCurve([9, 13, 21], [12, 18, 28], [16, 24, 38], [20, 32, 52], [25, 40, 68]),
  },
  actuary: {
    salaryRangeSummary: '税前 14万–55万/年（持正精算师证后跃升）',
    salaryCurve: makeCurve([11, 16, 25], [15, 22, 34], [20, 30, 46], [28, 42, 68], [36, 55, 92]),
  },
  'tax-specialist': {
    salaryRangeSummary: '税前 9万–40万/年（国际税务/四大经理吃香）',
    salaryCurve: makeCurve([7, 11, 17], [10, 15, 24], [13, 21, 34], [18, 30, 50], [22, 40, 72]),
  },
  'crossborder-trade': {
    salaryRangeSummary: '税前 9万–45万/年（业绩提成分化极大）',
    salaryCurve: makeCurve([7, 11, 18], [10, 16, 28], [14, 23, 42], [18, 33, 65], [22, 42, 95]),
  },

  // === 医疗与生命科学 ===
  physician: {
    salaryRangeSummary: '税前 10万–42万/年（规培期低，主治后大器晚成）',
    salaryCurve: makeCurve([6, 9, 14], [10, 14, 21], [14, 21, 32], [20, 30, 48], [26, 42, 72]),
  },
  dentist: {
    salaryRangeSummary: '税前 11万–48万/年（集采后暴利降温仍稳健）',
    salaryCurve: makeCurve([7, 11, 18], [11, 17, 28], [16, 25, 42], [22, 36, 62], [28, 46, 85]),
  },
  'pharma-rd': {
    salaryRangeSummary: '税前 11万–44万/年（硕博研发与CRA分化）',
    salaryCurve: makeCurve([8, 13, 21], [11, 18, 28], [15, 24, 38], [20, 33, 55], [26, 44, 76]),
  },
  'med-device-eng': {
    salaryRangeSummary: '税前 11万–44万/年（国产高端影像/手术机器人）',
    salaryCurve: makeCurve([9, 14, 22], [12, 19, 30], [16, 26, 42], [21, 35, 58], [26, 44, 76]),
  },
  'nurse-specialist': {
    salaryRangeSummary: '税前 7万–22万/年（三甲稳健，海外RN显著更高）',
    salaryCurve: makeCurve([5, 8, 13], [7, 11, 16], [9, 14, 21], [12, 18, 27], [15, 22, 34]),
  },
  'anesthesia-imaging-doc': {
    salaryRangeSummary: '税前 11万–38万/年（医院紧缺平台科室）',
    salaryCurve: makeCurve([7, 10, 15], [10, 15, 22], [14, 21, 32], [19, 29, 44], [24, 38, 60]),
  },
  ophthalmologist: {
    salaryRangeSummary: '税前 12万–50万/年（成熟屈光/白内障手术医生高）',
    salaryCurve: makeCurve([7, 11, 17], [11, 17, 26], [16, 26, 42], [24, 38, 65], [30, 50, 90]),
  },
  'tcm-doctor': {
    salaryRangeSummary: '税前 8万–32万/年（前期慢热，口碑名医后劲足）',
    salaryCurve: makeCurve([5, 8, 13], [8, 12, 18], [11, 17, 26], [15, 24, 38], [20, 32, 58]),
  },
  'rehab-therapist': {
    salaryRangeSummary: '税前 7万–26万/年（一线高端运动康复更高）',
    salaryCurve: makeCurve([5, 8, 12], [7, 11, 17], [10, 15, 24], [13, 20, 34], [16, 26, 44]),
  },
  'vet-doctor': {
    salaryRangeSummary: '税前 7万–32万/年（助理低，成熟宠物主刀紧缺）',
    salaryCurve: makeCurve([5, 7, 12], [8, 12, 19], [12, 18, 30], [16, 25, 44], [20, 32, 58]),
  },
  'bioinfo-scientist': {
    salaryRangeSummary: '税前 14万–52万/年（AI制药硕博吃香）',
    salaryCurve: makeCurve([11, 17, 28], [15, 23, 38], [20, 32, 52], [27, 44, 72], [34, 54, 92]),
  },

  // === 法律与公共事务 ===
  'corporate-lawyer': {
    salaryRangeSummary: '税前 9万–50万/年（初级内卷，资深合伙人高）',
    salaryCurve: makeCurve([6, 11, 22], [10, 17, 32], [15, 26, 48], [22, 38, 72], [28, 52, 110]),
  },
  'civil-servant': {
    salaryRangeSummary: '税前 9万–26万/年（含津贴公积金，以稳取胜）',
    salaryCurve: makeCurve([7, 11, 16], [9, 14, 20], [11, 17, 24], [14, 21, 29], [16, 25, 35]),
  },
  'diplomat-gr': {
    salaryRangeSummary: '税前 12万–48万/年（大厂GR高，部委稳）',
    salaryCurve: makeCurve([9, 13, 21], [12, 19, 30], [16, 27, 44], [22, 38, 65], [28, 48, 88]),
  },
  'police-officer': {
    salaryRangeSummary: '税前 10万–28万/年（含警衔执勤津贴，稳定）',
    salaryCurve: makeCurve([8, 12, 18], [10, 15, 22], [13, 18, 26], [16, 22, 32], [18, 26, 38]),
  },
  'ip-patent-lawyer': {
    salaryRangeSummary: '税前 11万–48万/年（涉外理工双栖专利律师高）',
    salaryCurve: makeCurve([8, 13, 22], [12, 19, 31], [16, 27, 45], [22, 38, 66], [28, 48, 90]),
  },

  // === 内容与设计 ===
  'ux-id-designer': {
    salaryRangeSummary: '税前 8万–36万/年（智能座舱/硬件ID较稳）',
    salaryCurve: makeCurve([7, 11, 18], [10, 15, 25], [13, 21, 35], [17, 29, 48], [21, 36, 62]),
  },
  'content-creator-pr': {
    salaryRangeSummary: '税前 7万–32万/年（极度二八分化）',
    salaryCurve: makeCurve([6, 9, 15], [8, 13, 22], [11, 18, 32], [14, 25, 48], [17, 32, 70]),
  },
  'ux-researcher': {
    salaryRangeSummary: '税前 9万–36万/年（岗位池小，名校大厂为主）',
    salaryCurve: makeCurve([7, 12, 19], [10, 16, 26], [14, 22, 35], [18, 30, 48], [22, 36, 62]),
  },
  'film-aigc-director': {
    salaryRangeSummary: '税前 8万–38万/年（项目制，AIGC复合型吃香）',
    salaryCurve: makeCurve([6, 9, 16], [9, 14, 24], [12, 20, 36], [16, 28, 54], [20, 38, 78]),
  },
  'fashion-designer': {
    salaryRangeSummary: '税前 7万–32万/年（户外机能面料/爆品买手高）',
    salaryCurve: makeCurve([6, 9, 15], [8, 13, 22], [11, 18, 31], [15, 25, 45], [18, 32, 62]),
  },

  // === 科研与教育 ===
  'scientist-prof': {
    salaryRangeSummary: '税前 14万–48万/年（青年青椒卷，帽子人才高）',
    salaryCurve: makeCurve([10, 16, 26], [13, 21, 34], [17, 27, 45], [22, 36, 64], [28, 48, 90]),
  },
  'k12-teacher': {
    salaryRangeSummary: '税前 8万–28万/年（一线名校高中名师偏高）',
    salaryCurve: makeCurve([6, 10, 16], [8, 13, 21], [10, 16, 26], [13, 21, 34], [16, 26, 42]),
  },
  'agritech-eng': {
    salaryRangeSummary: '税前 8万–28万/年（种业央企与科研院所稳健）',
    salaryCurve: makeCurve([7, 10, 16], [9, 13, 21], [12, 17, 27], [15, 22, 35], [18, 28, 45]),
  },
  'counselor-coach': {
    salaryRangeSummary: '税前 7万–28万/年（前期投入大，口碑积累后稳）',
    salaryCurve: makeCurve([5, 8, 13], [7, 11, 18], [10, 16, 26], [14, 22, 38], [18, 28, 52]),
  },
  'sports-health-pro': {
    salaryRangeSummary: '税前 7万–26万/年（校园编制稳，体能康复高）',
    salaryCurve: makeCurve([5, 8, 13], [7, 11, 18], [10, 15, 25], [13, 20, 34], [16, 25, 44]),
  },
};
